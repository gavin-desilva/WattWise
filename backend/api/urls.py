from django.urls import path
from . import views

urlpatterns = [
    path("carbonintensity/", views.get_carbon_intensity, name="carbon_intensity")
]