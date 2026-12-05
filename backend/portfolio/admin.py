from django.contrib import admin
from .models import ContactMessage, BlogPost


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    list_display = ['title', 'category', 'published', 'created_at']
    list_filter = ['published', 'category']
    search_fields = ['title', 'excerpt', 'body']
    prepopulated_fields = {'slug': ('title',)}
    readonly_fields = ['created_at', 'updated_at']


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'subject', 'created_at', 'emailed']
    search_fields = ['name', 'email', 'subject']
    list_filter = ['emailed', 'created_at']
    readonly_fields = ['created_at', 'emailed']
