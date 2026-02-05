from django.shortcuts import render, get_object_or_404
from django.http import HttpResponse, JsonResponse
from django.conf import settings
from django.core.files.storage import default_storage
from asgiref.sync import sync_to_async, async_to_sync
from django.http import StreamingHttpResponse, Http404

import os
import traceback
import ffmpeg
import threading
import anyio

from .tasks import download_movie_task
from .models import Movie

# Create your views here.

def test(request) :
    return HttpResponse("Test done.")

async def start_upload_url(request):
    if request.method == "POST":
        url = request.POST.get('url')
        name = request.POST.get('name')
        
        # 1. Create the record
        movie = await Movie.objects.acreate(
            movie_name=name,
            uploader=request.user
        )
        
        # 2. Trigger background task
        download_movie_task.delay(movie.id, url)
        
        return HttpResponse("Download started in background!")

# 1. This function runs in the background (The Worker)
def convert_to_hls_background(movie_id):
    try:
        # We fetch the movie again because this is a separate thread
        movie = Movie.objects.get(id=movie_id)
        
        input_path = movie.file.path
        output_dir = os.path.join(settings.MEDIA_ROOT, 'hls', str(movie.id))
        os.makedirs(output_dir, exist_ok=True)
        playlist_path = os.path.join(output_dir, 'playlist.m3u8')

        (
            ffmpeg
            .input(input_path)
            .output(playlist_path, 
                    format='hls', 
                    hls_time=10, # will be 6
                    hls_list_size=0,
                    hls_flags='independent_segments', # Helps seeking accuracy
                    hls_playlist_type='vod')
            .overwrite_output()
            .run(capture_stdout=True, capture_stderr=True)
        )

        movie.status = Movie.READY
        movie.save()
        print(f"HLS Conversion complete for: {movie.movie_name}")
    except Exception as e:
        print(f"HLS Error: {e}")

# 2. Async View
async def start_upload_file(request):
    if request.method == "GET":
        return render(request, 'stream/upload.html')
    
    if request.method == "POST":
        try:
            name = request.POST.get('name', 'Untitled Movie')
            description = request.POST.get('description', '')
            movie_file = request.FILES.get('movie_file')
            thumbnail_file = request.FILES.get('thumbnail')

            if not movie_file:
                return HttpResponse("No video file detected in request.", status=400)

            # Create Record (uploader=None ignores auth)
            movie = await Movie.objects.acreate(
                movie_name=name,
                description=description,
                uploader=None, # No auth check needed
                file=movie_file,
                thumbnail=thumbnail_file,
                file_name=movie_file.name,
                status=Movie.DOWNLOADING 
            )

            # Start the background thread
            thread = threading.Thread(target=convert_to_hls_background, args=(movie.id,))
            thread.start()
            
            return JsonResponse({
                "message": "Upload complete! Video is processing.",
                "movie_id": movie.id
            })

        except Exception as e:
            # Check your terminal/console for this print if it fails again
            print(f"POST ERROR: {e}") 
            return HttpResponse(f"Server Error: {str(e)}", status=500)
            
    return HttpResponse("Method not allowed", status=405)

async def watch_movie(request, movie_id):
    # Fetch movie metadata (does NOT load the 2GB file into RAM)
    try:
        movie = await Movie.objects.aget(id=movie_id)
    except Movie.DoesNotExist:
        return render(request, '404.html', status=404)

    return render(request, 'stream/watch.html', {'movie': movie})



# 2. Async Streaming View for the Video File (Bytes)
async def stream_movie_file(request, movie_id):
    try:
        movie = await Movie.objects.aget(id=movie_id)
    except Movie.DoesNotExist:
        raise Http404("Movie not found")

    file_path = movie.file.path
    if not os.path.exists(file_path):
        raise Http404("Physical file missing")

    file_size = os.path.getsize(file_path)
    
    # Handle Byte-Range Header for seeking
    range_header = request.headers.get("Range", None)
    start = 0
    if range_header:
        # Example: "bytes=5000-"
        try:
            start = int(range_header.replace("bytes=", "").split("-")[0])
        except (ValueError, IndexError):
            start = 0

    async def file_iterator(offset):
        # Using anyio for non-blocking async file reading
        async with await anyio.open_file(file_path, mode="rb") as f:
            await f.seek(offset)
            while True:
                chunk = await f.read(1024 * 1024) # 1MB chunks
                if not chunk:
                    break
                yield chunk

    response = StreamingHttpResponse(
        file_iterator(start), 
        status=206 if range_header else 200,
        content_type="video/mp4"
    )
    
    response['Accept-Ranges'] = 'bytes'
    response['Content-Length'] = str(file_size - start)
    response['Content-Range'] = f'bytes {start}-{file_size-1}/{file_size}'
    return response