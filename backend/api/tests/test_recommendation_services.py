
from django.test import SimpleTestCase

from ..services.reccomendation_services import (
    calculate_score,
    calculate_overall_score,
    match_periods,
    generate_recommendations
)


class TestRecommendationServices(SimpleTestCase):

    def setUp(self):
        self.carbon_data = [
            {
                "from": "2026-12-16T18:00:00Z",
                "to": "2026-12-16T18:30:00Z",
                "intensity": {
                    "forecast": 85,
                    "index": "low"
                }
            },
            {
                "from": "2026-12-16T18:30:00Z",
                "to": "2026-12-16T19:00:00Z",
                "intensity": {
                    "forecast": 180,
                    "index": "moderate"
                }
            }
        ]

        self.electricity_data = [
            {
                "valid_from": "2026-12-16T18:00:00Z",
                "valid_to": "2026-12-16T18:30:00Z",
                "value_inc_vat": 12.5
            },
            {
                "valid_from": "2026-12-16T18:30:00Z",
                "valid_to": "2026-12-16T19:00:00Z",
                "value_inc_vat": 25.0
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
            "from": "2026-12-16T18:00:00Z",
            "to": "2026-12-16T18:30:00Z",
            "carbon_intensity": 85,
            "carbon_index": "low",
            "price": 12.5
        })

    def test_no_matching_periods(self):
        electricity_data = [
            {
                "valid_from": "2026-12-16T20:00:00Z",
                "valid_to": "2026-12-16T20:30:00Z",
                "value_inc_vat": 15.0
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

        # The cheapest and greenest period should rank first
        self.assertEqual(
            result[0]["from"],
            "2026-12-16T18:00:00Z"
        )

        self.assertEqual(result[0]["price_score"], 100)
        self.assertEqual(result[0]["carbon_score"], 100)
        self.assertEqual(result[0]["overall_score"], 100)

        # The most expensive and highest-carbon period ranks last
        self.assertEqual(
            result[1]["from"],
            "2026-12-16T18:30:00Z"
        )

        self.assertEqual(result[1]["price_score"], 0)
        self.assertEqual(result[1]["carbon_score"], 0)
        self.assertEqual(result[1]["overall_score"], 0)

    def test_generate_recommendations_no_matching_periods(self):
        electricity_data = [
            {
                "valid_from": "2026-12-16T20:00:00Z",
                "valid_to": "2026-12-16T20:30:00Z",
                "value_inc_vat": 15.0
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

        self.assertEqual(result[0]["overall_score"], 100)
        self.assertEqual(result[1]["overall_score"], 0)
