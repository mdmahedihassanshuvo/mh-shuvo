import json
import logging

from django.conf import settings
from django.core.cache import cache
from django.core.exceptions import ValidationError
from django.core.mail import EmailMessage
from django.core.validators import validate_email
from django.http import FileResponse, JsonResponse
from django.middleware.csrf import get_token
from django.views.decorators.http import require_GET, require_POST

from .models import ContactMessage, BlogPost

logger = logging.getLogger(__name__)


@require_GET
def blog_posts(request, slug=None):
    posts = BlogPost.objects.filter(published=True)
    fields = ['slug', 'title', 'excerpt', 'category', 'created_at']
    if slug is not None:
        post = posts.filter(slug=slug).values(*fields, 'body').first()
        if post is None:
            return JsonResponse({'message': 'Post not found.'}, status=404)
        return JsonResponse(post)
    return JsonResponse({'posts': list(posts.values(*fields))})


@require_GET
def csrf(request):
    return JsonResponse({'csrfToken': get_token(request)})


@require_GET
def health(request):
    return JsonResponse({'status': 'ok'})


@require_GET
def index(request):
    built_index = settings.BASE_DIR / 'static' / 'portfolio' / 'index.html'
    if not built_index.exists():
        return JsonResponse({'message': 'Build the frontend with npm run build first.'}, status=503)
    return FileResponse(built_index.open('rb'), content_type='text/html')


@require_POST
def contact(request):
    if request.content_type != 'application/json':
        return JsonResponse({'message': 'Send the form as JSON.'}, status=415)
    if len(request.body) > 30000:
        return JsonResponse({'message': 'Message is too large.'}, status=413)
    try:
        data = json.loads(request.body)
    except (ValueError, UnicodeDecodeError):
        return JsonResponse({'message': 'Invalid JSON.'}, status=400)
    if not isinstance(data, dict):
        return JsonResponse({'message': 'Expected a form object.'}, status=400)
    fields = {}
    for key, limit in [('name', 100), ('email', 254), ('subject', 200), ('message', 5000)]:
        value = data.get(key)
        if not isinstance(value, str) or not value.strip() or len(value.strip()) > limit:
            return JsonResponse({'message': f'{key.capitalize()} is required and must be at most {limit} characters.'}, status=400)
        fields[key] = value.strip()
    try:
        validate_email(fields['email'])
    except ValidationError:
        return JsonResponse({'message': 'Enter a valid email address.'}, status=400)
    if any(c in fields['subject'] + fields['email'] for c in '\r\n'):
        return JsonResponse({'message': 'Subject and email must use a single line.'}, status=400)
    key = f"contact:{request.META.get('REMOTE_ADDR', '')}"
    if not cache.add(key, True, timeout=60):
        return JsonResponse({'message': 'Please wait a minute before sending another message.'}, status=429)
    try:
        entry = ContactMessage.objects.create(**fields)
    except Exception:
        cache.delete(key)
        logger.exception('Could not save contact message')
        return JsonResponse({'message': 'Unable to save your message. Please email me directly.'}, status=503)
    # Local submissions are stored in admin without claiming email delivery.
    if settings.EMAIL_BACKEND == 'django.core.mail.backends.smtp.EmailBackend':
        try:
            sent = EmailMessage(
                subject=fields['subject'],
                body=f"From: {fields['name']} <{fields['email']}>\n\n{fields['message']}",
                from_email=settings.DEFAULT_FROM_EMAIL,
                to=[settings.CONTACT_RECIPIENT_EMAIL],
                reply_to=[fields['email']],
            ).send(fail_silently=False)
            if sent:
                entry.emailed = True
                entry.save(update_fields=['emailed'])
        except Exception:
            logger.exception('Email notification failed for contact %s', entry.pk)
    return JsonResponse({'success': True, 'message': 'Thanks! Your message has been received.'}, status=201)
