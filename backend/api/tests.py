from django.test import TestCase
from rest_framework.test import APITestCase
from django.contrib.auth.models import User

# tests for user registration
class RegisterTests(APITestCase):
    # successful registration
    def test_user_can_register(self):
        response = self.client.post(
            "/api/register/",
            {
                "username": "testuser",
                "email": "test@example.com",
                "password": "TeamApollo1234"
            }
        )

        self.assertEqual(response.status_code, 201)

        self.assertTrue(
            User.objects.filter(username="testuser").exists()
        )

    # password is hashed and correct, not returned
    def test_password_hashed_and_correct(self):
            response = self.client.post(
                "/api/register/",
                {
                    "username": "testuser",
                    "email": "test@example.com",
                    "password": "TeamApollo1234"
                }
            )
    
            user = User.objects.get(username="testuser")

            self.assertNotEqual(user.password, "TeamApollo1234")

            self.assertTrue(user.check_password("TeamApollo1234"))

            self.assertNotIn("password", response.data)

    # missing username
    def test_user_not_created_missing_username(self):
        response = self.client.post(
            "/api/register/",
                {
                    "email": "test@example.com",
                    "password": "TeamApollo1234"
                }
            )

        self.assertEqual(response.status_code, 400)

        self.assertFalse(
            User.objects.filter(username="testuser").exists()
        )

    # missing email
    def test_user_not_created_missing_email(self):
        response = self.client.post(
            "/api/register/",
                {
                    "username": "testuser",
                    "password": "TeamApollo1234"
                }
            )

        self.assertEqual(response.status_code, 400)

        self.assertFalse(
            User.objects.filter(username="testuser").exists()
        )

    # missing password
    def test_user_not_created_missing_password(self):
        response = self.client.post(
            "/api/register/",
                {
                    "username": "testuser",
                    "email": "test@example.com"
                }
            )

        self.assertEqual(response.status_code, 400)

        self.assertFalse(
            User.objects.filter(username="testuser").exists()
        )

    # empty info
    def test_user_not_created_empty_fields(self):
        response = self.client.post(
            "/api/register/",
                {}
            )

        self.assertEqual(response.status_code, 400)

        self.assertFalse(
            User.objects.filter(username="testuser").exists()
        )

    # invalid email
    def test_user_not_created_invalid_email(self):
        response = self.client.post(
            "/api/register/",
            {
                "username": "testuser",
                "email": "notanemail",
                "password": "TeamApollo1234"
            }
        )

        self.assertEqual(response.status_code, 400)

        self.assertFalse(
            User.objects.filter(username="testuser").exists()
        )

    # invalid password
    def test_user_not_created_invalid_password(self):
        response = self.client.post(
            "/api/register/",
            {
                "username": "testuser",
                "email": "test@example.com",
                "password": "pass"
            }
        )

        self.assertEqual(response.status_code, 400)

        self.assertFalse(
            User.objects.filter(username="testuser").exists()
        )

    # duplicate email
    def test_user_not_created_duplicate_email(self):
        # set up one user
        self.client.post(
            "/api/register/",
            {
                "username": "testuser",
                "email": "test@example.com",
                "password": "TeamApollo1234"
            }
        )

        self.assertTrue(
            User.objects.filter(username="testuser").exists()
        )

        # new user with same email
        response = self.client.post(
            "/api/register/",
            {
                "username": "testuserwithsameemail",
                "email": "test@example.com",
                "password": "TeamApollo1234"
            }
        )

        self.assertEqual(response.status_code, 400)

        self.assertFalse(
            User.objects.filter(username="testuserwithsameemail").exists()
        )