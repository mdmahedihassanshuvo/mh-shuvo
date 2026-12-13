from django.urls import path
from . import views, ai_views

# API endpoints only (React handles all page routing)
urlpatterns = [
    path('ai/chat/', ai_views.chat, name='ai_chat'),
    path('blog/', views.blog_posts, name='blog_posts'),
    path('blog/<slug:slug>/', views.blog_posts, name='blog_post'),
    path('csrf/', views.csrf, name='api_csrf'),
    path('health/', views.health, name='api_health'),
    path('contact/', views.contact, name='api_contact'),
]
