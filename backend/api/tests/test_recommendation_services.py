
from datetime import datetime, timedelta, timezone

from django.test import SimpleTestCase

from ..services.reccomendation_services import (
    calculate_score,
    calculate_overall_score,
    match_periods,
    generate_recommendations
)


class TestRecommendationServices(SimpleTestCase):

    def setUp(self):

        # Generate future timestamps for testing
        start = (
            datetime.now(timezone.utc) + timedelta(hours=1)
        ).replace(minute=0, second=0, microsecond=0)

        middle = start + timedelta(minutes=30)
        end = start + timedelta(hours=1)

        self.start_string = start.strftime("%Y-%m-%dT%H:%M:%SZ")
        self.middle_string = middle.strftime("%Y-%m-%dT%H:%M:%SZ")
        self.end_string = end.strftime("%Y-%m-%dT%H:%M:%SZ")

        self.carbon_data = [
            {
                "from": self.start_string,
                "to": self.middle_string,
                "intensity": {
                    "forecast": 85,
                    "index": "low"
                }
            },
            {
                "from": self.middle_string,
                "to": self.end_string,
                "intensity": {
                    "forecast": 180,
                    "index": "moderate"
                }
            }
        ]

        self.electricity_data = [
            {
                "valid_from": self.start_string,
                "valid_to": self.middle_string,
                "price_inc_vat": 12.5
            },
            {
                "valid_from": self.middle_string,
                "valid_to": self.end_string,
                "price_inc_vat": 25.0
            }
        ]

    # MATCH PERIODS

    def test_match_periods(self):

        result = match_periods(
            self.carbon_data,
            self.electricity_data
        )

        self.assertEqual(len(result), 2)

        self.assertEqual(result[0], {
            "from": self.start_string,
            "to": self.middle_string,
            "carbon_intensity": 85,
            "carbon_index": "low",
            "price": 12.5
        })

        self.assertEqual(result[1], {
            "from": self.middle_string,
            "to": self.end_string,
            "carbon_intensity": 180,
            "carbon_index": "moderate",
            "price": 25.0
        })

    def test_no_matching_periods(self):

        electricity_data = [
            {
                "valid_from": "2030-01-01T20:00:00Z",
                "valid_to": "2030-01-01T20:30:00Z",
                "price_inc_vat": 15.0
            }
        ]

        result = match_periods(
            self.carbon_data,
            electricity_data
        )

        self.assertEqual(result, [])

    # CALCULATE SCORE

    def test_calculate_score_lowest_value(self):

        result = calculate_score(10, 10, 30)

        self.assertEqual(result, 100)

    def test_calculate_score_highest_value(self):

        result = calculate_score(30, 10, 30)

        self.assertEqual(result, 0)

    def test_calculate_score_middle_value(self):

        result = calculate_score(20, 10, 30)

        self.assertEqual(result, 50)

    def test_calculate_score_identical_values(self):

        result = calculate_score(10, 10, 10)

        self.assertEqual(result, 100)

    # CALCULATE OVERALL SCORE

    def test_calculate_overall_score(self):

        result = calculate_overall_score(100, 80)

        self.assertEqual(result, 90)

    def test_calculate_overall_score_custom_weight(self):

        result = calculate_overall_score(100, 80, 0.8)

        self.assertEqual(result, 96)

    # GENERATE RECOMMENDATIONS

    def test_generate_recommendations(self):

        result = generate_recommendations(
            self.carbon_data,
            self.electricity_data
        )

        self.assertEqual(len(result), 2)

        # Cheapest and greenest period should rank first
        self.assertEqual(
            result[0]["from"],
            self.start_string
        )

        self.assertEqual(result[0]["price_score"], 100)
        self.assertEqual(result[0]["carbon_score"], 100)
        self.assertEqual(result[0]["overall_score"], 100)

        # Most expensive and highest-carbon period ranks last
        self.assertEqual(
            result[1]["from"],
            self.middle_string
        )

        self.assertEqual(result[1]["price_score"], 0)
        self.assertEqual(result[1]["carbon_score"], 0)
        self.assertEqual(result[1]["overall_score"], 0)

    def test_generate_recommendations_no_matching_periods(self):

        electricity_data = [
            {
                "valid_from": "2030-01-01T20:00:00Z",
                "valid_to": "2030-01-01T20:30:00Z",
                "price_inc_vat": 15.0
            }
        ]

        result = generate_recommendations(
            self.carbon_data,
            electricity_data
        )

        self.assertEqual(result, [])

    def test_generate_recommendations_custom_weight(self):

        result = generate_recommendations(
            self.carbon_data,
            self.electricity_data,
            price_weight=0.8
        )

        self.assertEqual(len(result), 2)
        self.assertEqual(result[0]["overall_score"], 100)
        self.assertEqual(result[1]["overall_score"], 0)
