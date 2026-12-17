from django.urls import path
from . import views

urlpatterns = [
    path("carbonintensity/", views.get_carbon_intensity, name="carbon_intensity"),
    path("register/", views.register.as_view(), name="register"),
    path("recommendations/", views.recommendations, name="recommendations"),
]