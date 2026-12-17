import requests
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated
from .serializer import RegisterSerializer
from .services import fetch_carbon_intensity, fetch_electricity_prices

# add authentication to a dashboard view once we have
# a pre-login homepage set up too - permission_classes = [IsAuthenticated]


@api_view(["GET"])
def get_carbon_intensity(request):
    try:
        data = fetch_carbon_intensity()

        return Response(data)

    except requests.exceptions.Timeout:
        return Response(
            {"error": "Carbon API timed out"},
            status=status.HTTP_504_GATEWAY_TIMEOUT
        )

    except requests.exceptions.RequestException:
        return Response(
            {"error": "Unable to retrieve carbon data"},
            status=status.HTTP_502_BAD_GATEWAY
        )

@api_view(["GET"])
def get_electricity_prices(request):
    try:
        data = fetch_electricity_prices()
        return Response(data)

    except requests.exceptions.Timeout:
        return Response(
            {"error": "Octopus Energy API timed out"},
            status=status.HTTP_504_GATEWAY_TIMEOUT,
        )

    except requests.exceptions.RequestException:
        return Response(
            {"error": "Unable to retrieve electricity price data"},
            status=status.HTTP_502_BAD_GATEWAY,
        )

@api_view(["POST"])
def register(request):
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response(
            {"message": "Account created successfully!"}, 
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )