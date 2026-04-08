from django.urls import path
from .views import home, register, me, property_list, property_detail, create_booking, my_bookings, cancel_booking
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('', home, name='home'),
    path('me/', me, name='me'),
    path('register/', register, name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    path('properties/', property_list, name='property_list'),
    path('properties/<int:pk>/', property_detail, name='property_detail'),

    path('bookings/', create_booking, name='create_booking'),
    path('bookings/me/', my_bookings, name='my_bookings'),
    path('bookings/<int:pk>/cancel/', cancel_booking, name='cancel_booking'),
]