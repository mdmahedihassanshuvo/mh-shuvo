from django.test import TestCase
from django.core.management import call_command
from pathlib import Path
from tempfile import TemporaryDirectory
import json
from .models import BlogPost


class BlogTests(TestCase):
    def test_static_export_does_not_publish_drafts(self):
        BlogPost.objects.create(title='Draft', slug='private-draft', excerpt='Private', body='Private draft body')
        BlogPost.objects.create(title='Article', slug='public-post', excerpt='Public', body='Published body', published=True)
        with TemporaryDirectory(prefix='portfolio-blog-test-') as directory:
            output = Path(directory) / 'blog.json'
            call_command('export_blog', output=output, verbosity=0)
            data = json.loads(output.read_text(encoding='utf-8'))
            self.assertEqual([post['slug'] for post in data['posts']], ['public-post'])
            self.assertEqual(data['posts'][0]['body'], 'Published body')
            self.assertNotIn('Private draft body', output.read_text(encoding='utf-8'))

    def test_empty_journal_has_no_seeded_posts(self):
        self.assertEqual(self.client.get('/api/blog/').json(), {'posts': []})

    def test_drafts_are_private(self):
        BlogPost.objects.create(title='Draft', slug='draft', excerpt='Draft excerpt', body='Private draft')
        self.assertEqual(self.client.get('/api/blog/').json(), {'posts': []})
        self.assertEqual(self.client.get('/api/blog/draft/').status_code, 404)

    def test_published_posts_can_be_listed_and_read(self):
        BlogPost.objects.create(title='Published article', slug='published', excerpt='An excerpt', body='First paragraph.\n\nSecond paragraph.', published=True)
        listing = self.client.get('/api/blog/').json()['posts']
        self.assertEqual(len(listing), 1)
        self.assertEqual(listing[0]['slug'], 'published')
        self.assertNotIn('body', listing[0])
        detail = self.client.get('/api/blog/published/').json()
        self.assertEqual(detail['body'], 'First paragraph.\n\nSecond paragraph.')

    def test_public_api_cannot_publish(self):
        self.assertEqual(self.client.post('/api/blog/', {'title': 'Unwanted post'}).status_code, 405)
        self.assertEqual(BlogPost.objects.count(), 0)
