from django.contrib.auth.models import User
from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    email = serializers.EmailField(required=True)

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def validate_email(self, input_email):
        if User.objects.filter(email=input_email).exists():
            raise serializers.ValidationError("Email already in use!")
        return input_email

    # use validation rules in project/settings.py
    def validate_password(self, input_password):
        validate_password(input_password)
        return input_password

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"]
        )

        return user