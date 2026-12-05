from django.contrib import admin
from django.urls import path, include, re_path
from portfolio.views import index

urlpatterns = [
    path('manage/', admin.site.urls),
    path('api/', include('portfolio.urls')),
    re_path(r'^(?!api(?:/|$)|manage(?:/|$)|static(?:/|$)).*$', index),
]
