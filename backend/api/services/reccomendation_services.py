from datetime import datetime, timezone
def calculate_score(value, minimum, maximum):
    """
    Converts a value into a score between 0 and 100.
    Lower values receive higher scores.
    """

    if maximum == minimum:
        return 100

    score = 100 * (maximum - value) / (maximum - minimum)

    return round(score, 2)


def calculate_overall_score(price_score, carbon_score, price_weight=0.5):
    """
    Combines price and carbon scores.
    Default weighting is 50% price and 50% carbon.
    """

    carbon_weight = 1 - price_weight

    overall_score = (
        price_score * price_weight
        + carbon_score * carbon_weight
    )

    return round(overall_score, 2)


def match_periods(carbon_data, electricity_data):
    """
    Matches carbon intensity and electricity prices
    using their start and end timestamps.
    """
    now = datetime.now(timezone.utc)

    matched_periods = []
    #print("CARBON FIRST PERIOD:", carbon_data[0])
    #print("ELECTRICITY FIRST PERIOD:", electricity_data[0])

    for carbon_period in carbon_data:
        for electricity_period in electricity_data:

            carbon_from = datetime.fromisoformat(
                carbon_period["from"].replace("Z", "+00:00")
            )

            electricity_from = datetime.fromisoformat(
                electricity_period["valid_from"].replace("Z", "+00:00")
            )

            carbon_to = datetime.fromisoformat(
                carbon_period["to"].replace("Z", "+00:00")
            )

            electricity_to = datetime.fromisoformat(
                electricity_period["valid_to"].replace("Z", "+00:00")
            )

            if (
                carbon_from == electricity_from
                and carbon_to == electricity_to
                and carbon_from > now
            ):
                matched_periods.append({
                    "from": carbon_period["from"],
                    "to": carbon_period["to"],
                    "carbon_intensity": carbon_period["intensity"]["forecast"],
                    "carbon_index": carbon_period["intensity"]["index"],
                    "price": electricity_period["price_inc_vat"]
                })

    return matched_periods


def generate_recommendations(carbon_data, electricity_data, price_weight=0.5):
    """
    Matches the datasets, calculates scores and ranks
    electricity usage periods.
    """

    matched_periods = match_periods(carbon_data, electricity_data)

    if not matched_periods:
        return []

    prices = [period["price"] for period in matched_periods]
    carbon_values = [period["carbon_intensity"] for period in matched_periods]

    minimum_price = min(prices)
    maximum_price = max(prices)

    minimum_carbon = min(carbon_values)
    maximum_carbon = max(carbon_values)

    recommendations = []

    for period in matched_periods:

        price_score = calculate_score(
            period["price"],
            minimum_price,
            maximum_price
        )

        carbon_score = calculate_score(
            period["carbon_intensity"],
            minimum_carbon,
            maximum_carbon
        )

        overall_score = calculate_overall_score(
            price_score,
            carbon_score,
            price_weight
        )

        recommendations.append({
            **period,
            "price_score": price_score,
            "carbon_score": carbon_score,
            "overall_score": overall_score
        })

    recommendations.sort(
        key=lambda period: period["overall_score"],
        reverse=True
    )

    return recommendations
