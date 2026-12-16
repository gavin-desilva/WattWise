from django.test import TestCase
from datetime import datetime, timezone
from unittest.mock import patch, Mock

from .services import get_time_range, fetch_carbon_intensity


class GetTimeRangeTests(TestCase):

    def test_get_time_range_returns_12_hours_before_and_after(self):

        fixed_now = datetime(2026, 12, 15, 12, 0, tzinfo=timezone.utc)

        with patch("api.services.datetime") as mock_datetime:
            mock_datetime.now.return_value = fixed_now

            start, end = get_time_range()

        self.assertEqual(start, "2026-12-15T00:00Z")
        self.assertEqual(end, "2026-12-16T00:00Z")

    def test_get_time_range_returns_two_strings(self):
        result = get_time_range()

        self.assertIsInstance(result, tuple)
        self.assertEqual(len(result), 2)
        self.assertIsInstance(result[0], str)
        self.assertIsInstance(result[1], str)

class FetchCarbonIntensityTests(TestCase):

    @patch("api.services.requests.get")
    @patch("api.services.get_time_range")
    def test_fetch_carbon_intensity_returns_json(self, mock_time_range, mock_get):

        # Arrange
        mock_time_range.return_value = (
            "2026-12-15T00:00Z",
            "2026-12-16T00:00Z"
        )

        expected_data = {
            "data": [
                {
                    "intensity": {
                        "forecast": 120,
                        "index": "moderate"
                    }
                }
            ]
        }

        mock_response = Mock()
        mock_response.json.return_value = expected_data
        mock_get.return_value = mock_response

        # Act
        result = fetch_carbon_intensity()

        # Assert
        self.assertEqual(result, expected_data)

        mock_time_range.assert_called_once()

        mock_get.assert_called_once_with(
            "https://api.carbonintensity.org.uk/intensity/2026-12-15T00:00Z/2026-12-16T00:00Z",
            timeout=10
        )

        mock_response.raise_for_status.assert_called_once()
        mock_response.json.assert_called_once()

# Create your tests here.
