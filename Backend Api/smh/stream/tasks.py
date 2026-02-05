import requests
import os
import traceback
import ffmpeg
from celery import shared_task
from django.conf import settings
from django.core.files.storage import default_storage
from .models import Movie, TaskError

@shared_task
def download_movie_task(movie_id, download_url):
    try:
        movie = Movie.objects.get(id=movie_id)
    except Movie.DoesNotExist:
        return "Movie not found"
    
    # Update status to Downloading
    movie.status = Movie.DOWNLOADING
    movie.save()
    
    try:
        # --- PHASE 1: DOWNLOAD ---
        response = requests.get(download_url, stream=True, timeout=3600)
        response.raise_for_status()

        filename = f"{movie.movie_name.replace(' ', '_')}_{movie.id}.mp4"
        relative_file_path = os.path.join('videos', filename)
        # Absolute path for FFmpeg to find the file
        absolute_input_path = os.path.join(settings.MEDIA_ROOT, relative_file_path)

        with default_storage.open(relative_file_path, 'wb+') as destination:
            for chunk in response.iter_content(chunk_size=1024 * 1024):
                if chunk:
                    destination.write(chunk)

        # Save file path to database first
        movie.file = relative_file_path
        movie.save()

        # --- PHASE 2: HLS CONVERSION ---
        # Update status so user knows conversion has started
        # (Optional: Add 'processing' to your STATUS_CHOICES)
        output_dir = os.path.join(settings.MEDIA_ROOT, 'hls', str(movie.id))
        os.makedirs(output_dir, exist_ok=True)
        playlist_path = os.path.join(output_dir, 'playlist.m3u8')

        (
            ffmpeg
            .input(absolute_input_path)
            .output(playlist_path, 
                    format='hls', 
                    hls_time=10, 
                    hls_list_size=0)
            .overwrite_output()
            .run(capture_stdout=True, capture_stderr=True)
        )
        
        # --- PHASE 3: FINISH ---
        movie.status = Movie.READY
        movie.save()
        
        return f"Success: {movie.movie_name} downloaded and converted to HLS."

    except Exception as e:
        movie.status = Movie.ERROR
        movie.save()

        TaskError.objects.create(
            movie=movie,
            error_message=str(e),
            stack_trace=traceback.format_exc(),
            task_name="download_movie_task"
        )
        return f"Failed: {str(e)}"
    
