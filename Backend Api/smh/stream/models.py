from django.contrib.auth.models import User
from django.db import models

# Create your models here.
class Movie(models.Model):
    # Status constants
    PENDING = 'pending'
    DOWNLOADING = 'downloading'
    READY = 'ready'
    ERROR = 'error'
    
    STATUS_CHOICES = [
        (PENDING, 'Pending'),
        (DOWNLOADING, 'Downloading'),
        (READY, 'Ready'),
        (ERROR, 'Error'),
    ]

    uploader = models.ForeignKey(
        User, 
        on_delete=models.SET_NULL, 
        null=True,
        blank=True,
        related_name='movies'
    )
    movie_name = models.CharField(max_length=255, blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    
    # Store the external URL temporarily if downloading from a link
    source_url = models.URLField(max_length=1000, blank=True, null=True)
    
    # File handling
    file = models.FileField(upload_to='videos/', blank=True, null=True)
    thumbnail = models.ImageField(upload_to='thumbnails/', blank=True, null=True)
    
    # Status and Metadata
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default=PENDING)
    file_name = models.CharField(max_length=255, editable=False, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(blank=True, null=True)

    def __str__(self):
        return f"{self.movie_name} [{self.status}]"

    def save(self, *args, **kwargs):
        if self.file and not self.file_name:
            self.file_name = self.file.name
        super().save(*args, **kwargs)

class TaskError(models.Model):
    # Link it to the movie so you know which one failed
    movie = models.ForeignKey(
        'Movie', 
        on_delete=models.CASCADE, 
        related_name='task_errors'
    )
    
    # What went wrong?
    error_message = models.TextField()
    stack_trace = models.TextField(blank=True, null=True) # The full Python error
    
    # Metadata
    task_name = models.CharField(max_length=255) # e.g., "download_movie_task"
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Error for {self.movie.movie_name} at {self.created_at}"