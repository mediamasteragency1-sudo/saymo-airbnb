from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework import status
from .serializers import RegisterSerializer, PropertySerializer, BookingSerializer
from rest_framework.permissions import IsAuthenticated
from .models import Property, Booking


@api_view(['GET'])
def home(request):
    return Response({"message": "API SAYMO fonctionne parfaitement"})


@api_view(['POST'])
def register(request):
    serializer = RegisterSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({"message": "Utilisateur créé avec succès"}, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me(request):
    user = request.user
    return Response({"id": user.id, "username": user.username, "email": user.email})


@api_view(['GET'])
def property_list(request):
    properties = Property.objects.filter(is_available=True).order_by('-created_at')

    city = request.GET.get('city')
    country = request.GET.get('country')
    max_price = request.GET.get('max_price')

    if city:
        properties = properties.filter(city__icontains=city)
    if country:
        properties = properties.filter(country__icontains=country)
    if max_price:
        properties = properties.filter(price_per_night__lte=max_price)

    serializer = PropertySerializer(properties, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['GET'])
def property_detail(request, pk):
    try:
        property_obj = Property.objects.get(pk=pk)
    except Property.DoesNotExist:
        return Response({"error": "Logement introuvable"}, status=status.HTTP_404_NOT_FOUND)

    serializer = PropertySerializer(property_obj, context={'request': request})
    return Response(serializer.data)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def create_booking(request):
    serializer = BookingSerializer(data=request.data, context={'request': request})
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def my_bookings(request):
    bookings = Booking.objects.filter(guest=request.user)
    serializer = BookingSerializer(bookings, many=True, context={'request': request})
    return Response(serializer.data)


@api_view(['DELETE'])
@permission_classes([IsAuthenticated])
def cancel_booking(request, pk):
    try:
        booking = Booking.objects.get(pk=pk, guest=request.user)
    except Booking.DoesNotExist:
        return Response({"error": "Réservation introuvable"}, status=status.HTTP_404_NOT_FOUND)
    booking.status = 'cancelled'
    booking.save()
    return Response({"message": "Réservation annulée"}, status=status.HTTP_200_OK)