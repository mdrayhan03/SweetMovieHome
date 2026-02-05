"""
URL configuration for smh project stream app.
"""
from django.conf import settings
from django.conf.urls.static import static
from django.urls import path
from . import views

urlpatterns = [
    path('test/', views.test, name='test'),
    path('start-upload/', views.start_upload_file, name='start_upload'),
    path('watch/<int:movie_id>/', views.watch_movie, name='watch_movie'),
    path('watch-stream/<int:movie_id>/', views.stream_movie_file, name='movie-stream'),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
