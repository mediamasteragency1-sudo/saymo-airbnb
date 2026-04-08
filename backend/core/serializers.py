from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Property, Booking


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


class BookingSerializer(serializers.ModelSerializer):
    property_title = serializers.CharField(source='property.title', read_only=True)
    property_city = serializers.CharField(source='property.city', read_only=True)
    property_country = serializers.CharField(source='property.country', read_only=True)
    property_image = serializers.SerializerMethodField()
    guest_username = serializers.CharField(source='guest.username', read_only=True)

    class Meta:
        model = Booking
        fields = [
            'id',
            'property',
            'property_title',
            'property_city',
            'property_country',
            'property_image',
            'guest',
            'guest_username',
            'check_in',
            'check_out',
            'guests_count',
            'total_price',
            'status',
            'created_at',
        ]
        read_only_fields = ['guest', 'total_price', 'status', 'created_at']

    def get_property_image(self, obj):
        request = self.context.get('request')
        if obj.property.image and request:
            return request.build_absolute_uri(obj.property.image.url)
        elif obj.property.image:
            return obj.property.image.url
        return None

    def validate(self, data):
        check_in = data.get('check_in')
        check_out = data.get('check_out')
        if check_in and check_out and check_out <= check_in:
            raise serializers.ValidationError("Check-out must be after check-in.")
        return data

    def create(self, validated_data):
        property_obj = validated_data['property']
        check_in = validated_data['check_in']
        check_out = validated_data['check_out']
        nights = (check_out - check_in).days
        total_price = property_obj.price_per_night * nights
        validated_data['total_price'] = total_price
        validated_data['guest'] = self.context['request'].user
        return super().create(validated_data)