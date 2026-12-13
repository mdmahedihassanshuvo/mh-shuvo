from unittest.mock import patch
from django.test import SimpleTestCase, Client
from django.core.cache import cache

class AITest(SimpleTestCase):
    def setUp(self):
        cache.clear()
        self.client = Client(enforce_csrf_checks=True)
    def test_validation(self):
        self.assertEqual(self.client.post("/api/ai/chat/", {"question":""}, content_type="application/json").status_code,400)
    @patch("portfolio.ai_views.retrieve", return_value=[])
    @patch("portfolio.ai_views.answer", return_value="Python")
    def test_answer_and_limit(self, answer, retrieve):
        response = self.client.post("/api/ai/chat/", {"question":"Skills?"}, content_type="application/json")
        self.assertEqual(response.json()["answer"],"Python")
        self.assertEqual(self.client.post("/api/ai/chat/", {"question":"Skills?"}, content_type="application/json").status_code,429)
    def test_origin(self):
        self.assertEqual(self.client.options("/api/ai/chat/", HTTP_ORIGIN="https://evil.example").status_code,403)
