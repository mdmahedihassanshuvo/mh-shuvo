import json
from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.core.cache import cache
from django.test import Client, TestCase, override_settings

from .models import ContactMessage


@override_settings(EMAIL_BACKEND='django.core.mail.backends.console.EmailBackend')
class ContactTests(TestCase):
    def setUp(self):
        cache.clear()
        self.client = Client(enforce_csrf_checks=True)
        self.token = self.client.get('/api/csrf/').json()['csrfToken']
        self.form = dict(name='Test Visitor', email='visitor@example.com', subject='A project', message='Build a useful app.')

    def post(self, data=None, **kwargs):
        return self.client.post('/api/contact/', json.dumps(self.form if data is None else data),
                                content_type='application/json', HTTP_X_CSRFTOKEN=self.token, **kwargs)

    def test_valid_message_is_saved_without_smtp(self):
        response = self.post()
        self.assertEqual(response.status_code, 201)
        entry = ContactMessage.objects.get()
        self.assertEqual(entry.email, self.form['email'])
        self.assertFalse(entry.emailed)

    def test_csrf_is_required(self):
        response = self.client.post('/api/contact/', self.form, content_type='application/json')
        self.assertEqual(response.status_code, 403)
        self.assertFalse(ContactMessage.objects.exists())

    @override_settings(CSRF_TRUSTED_ORIGINS=['http://127.0.0.1:5173'])
    def test_vite_origin_can_submit_with_csrf(self):
        response = self.post(HTTP_ORIGIN='http://127.0.0.1:5173', HTTP_HOST='127.0.0.1:8000')
        self.assertEqual(response.status_code, 201)

    def test_untrusted_origin_is_rejected(self):
        response = self.post(HTTP_ORIGIN='https://untrusted.example', HTTP_HOST='127.0.0.1:8000')
        self.assertEqual(response.status_code, 403)

    def test_invalid_inputs_are_rejected(self):
        for payload in [[], None, 'text', {**self.form, 'name': 2}, {**self.form, 'email': 'bad'},
                        {**self.form, 'subject': 'x\nInjected'}, {**self.form, 'message': ' '},
                        {**self.form, 'name': 'n' * 101}, {**self.form, 'subject': 's' * 201},
                        {**self.form, 'message': 'm' * 5001}, {**self.form, 'email': []}]:
            with self.subTest(payload=type(payload)):
                response = self.client.post('/api/contact/', json.dumps(payload), content_type='application/json', HTTP_X_CSRFTOKEN=self.token)
                self.assertEqual(response.status_code, 400)
        self.assertFalse(ContactMessage.objects.exists())

    def test_malformed_json(self):
        response = self.client.post('/api/contact/', '{', content_type='application/json', HTTP_X_CSRFTOKEN=self.token)
        self.assertEqual(response.status_code, 400)

    def test_content_type_and_size(self):
        response = self.client.post('/api/contact/', 'hello', content_type='text/plain', HTTP_X_CSRFTOKEN=self.token)
        self.assertEqual(response.status_code, 415)
        response = self.post({**self.form, 'message': 'x' * 31000})
        self.assertEqual(response.status_code, 413)

    def test_repeat_is_throttled(self):
        self.assertEqual(self.post().status_code, 201)
        self.assertEqual(self.post().status_code, 429)
        self.assertEqual(ContactMessage.objects.count(), 1)

    @override_settings(EMAIL_BACKEND='django.core.mail.backends.smtp.EmailBackend')
    @patch('portfolio.views.EmailMessage')
    def test_smtp_uses_reply_to(self, mail):
        mail.return_value.send.return_value = 1
        self.assertEqual(self.post().status_code, 201)
        self.assertEqual(mail.call_args.kwargs['reply_to'], [self.form['email']])
        self.assertTrue(ContactMessage.objects.get().emailed)

    @override_settings(EMAIL_BACKEND='django.core.mail.backends.smtp.EmailBackend')
    @patch('portfolio.views.EmailMessage')
    def test_smtp_failure_preserves_message(self, mail):
        mail.return_value.send.side_effect = OSError('private error details')
        with self.assertLogs('portfolio.views', level='ERROR'):
            response = self.post()
        self.assertEqual(response.status_code, 201)
        self.assertFalse(ContactMessage.objects.get().emailed)
        self.assertNotIn('private error', response.content.decode())

    def test_only_post_is_allowed(self):
        self.assertEqual(self.client.get('/api/contact/').status_code, 405)

    def test_health_and_frontend_routes(self):
        self.assertEqual(self.client.get('/api/health/').json(), {'status': 'ok'})
        for route in ['/', '/about', '/projects', '/blog', '/blog/field-apps', '/contact', '/missing']:
            with self.subTest(route=route):
                response = self.client.get(route)
                self.assertEqual(response.status_code, 200)
                self.assertEqual(response['Content-Type'], 'text/html')
                response.close()
        self.assertEqual(self.client.get('/api/missing/').status_code, 404)

    def test_admin_inbox_requires_login(self):
        self.assertEqual(self.client.get('/manage/portfolio/contactmessage/').status_code, 302)
        user = get_user_model().objects.create_superuser(username='admin-test', email='admin@example.com', password='test-password')
        self.client.force_login(user)
        self.assertEqual(self.client.get('/manage/portfolio/contactmessage/').status_code, 200)
