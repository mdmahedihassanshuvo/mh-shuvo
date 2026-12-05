import json
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand
from django.core.serializers.json import DjangoJSONEncoder

from portfolio.models import BlogPost


class Command(BaseCommand):
    help = 'Export only published blog posts for the static GitHub Pages site.'

    def add_arguments(self, parser):
        parser.add_argument('--output', type=Path)

    def handle(self, *args, **options):
        target = options['output'] or settings.BASE_DIR.parent / 'frontend' / 'public' / 'blog.json'
        posts = list(BlogPost.objects.filter(published=True).values(
            'slug', 'title', 'excerpt', 'category', 'body', 'created_at',
        ))
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(json.dumps({'posts': posts}, cls=DjangoJSONEncoder,
                                     ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        self.stdout.write(self.style.SUCCESS(f'Exported {len(posts)} published posts to {target}'))
