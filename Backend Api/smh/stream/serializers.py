from rest_framework import serializers
from django.urls import reverse
from .models import Movie

class MovieSerializer(serializers.ModelSerializer):
    # uploader is read-only because we set it from request.user in the view
    uploader_name = serializers.ReadOnlyField(source='uploader.username')
    
    class Meta:
        model = Movie
        fields = [
            'id', 'uploader_name', 'movie_name', 'description', 
            'source_url', 'file', 'thumbnail', 'status', 
            'created_at', 'updated_at'
        ]
        read_only_fields = ['status', 'id', 'created_at', 'updated_at']

class MovieSerializer(serializers.ModelSerializer):
    # This field generates the direct link to the video stream
    stream_url = serializers.SerializerMethodField()

    class Meta:
        model = Movie
        fields = [
            'id', 'movie_name', 'description', 
            'thumbnail', 'status', 'stream_url', 
            'created_at'
        ]

    def get_stream_url(self, obj):
        request = self.context.get('request')
        # We point this to the 'movie-stream' name defined in urls.py
        url = reverse('movie-stream', kwargs={'movie_id': obj.id})
        if request is not None:
            return request.build_absolute_uri(url)
        return url