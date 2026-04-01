from django.contrib.auth.models import User
from rest_framework import serializers

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password']

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            password=validated_data['password']
        )
        return user
    

from .models import Property

class PropertySerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()
    host_username = serializers.CharField(source='host.username', read_only=True)

    class Meta:
        model = Property
        fields = [
            'id',
            'host',
            'host_username',
            'title',
            'description',
            'country',
            'city',
            'address',
            'price_per_night',
            'bedrooms',
            'bathrooms',
            'guests',
            'image',
            'is_available',
            'created_at',
        ]

    def get_image(self, obj):
        request = self.context.get('request')
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        elif obj.image:
            return obj.image.url
        return None