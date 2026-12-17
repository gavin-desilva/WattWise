from django.urls import path
from . import views

urlpatterns = [
    path("carbonintensity/", views.get_carbon_intensity, name="carbon_intensity"),
    path("electricityprices/", views.get_electricity_prices, name="electricity_prices"),
    path("register/", views.register.as_view(), name="register"),
    path("recommendations/", views.recommendations, name="recommendations"),
]