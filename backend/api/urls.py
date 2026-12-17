from django.urls import path
from rest_framework_simplejwt.views import (TokenObtainPairView, TokenRefreshView)
from . import views

urlpatterns = [
    path("carbonintensity/", views.get_carbon_intensity, name="carbon_intensity"),
    path("register/", views.register, name="register"),
    path("token/", TokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("electricityprices/", views.get_electricity_prices, name="electricity_prices"),
    path("recommendations/", views.recommendations, name="recommendations"),
]