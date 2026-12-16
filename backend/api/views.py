import requests
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .services import fetch_carbon_intensity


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