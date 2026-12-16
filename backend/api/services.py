import requests
from datetime import datetime, timedelta, timezone

def get_time_range():
    now = datetime.now(timezone.utc)

    twelve_hours_before = now - timedelta(hours=12)
    twelve_hours_ahead = now + timedelta(hours=12)

    start = twelve_hours_before.strftime("%Y-%m-%dT%H:%MZ")
    end = twelve_hours_ahead.strftime("%Y-%m-%dT%H:%MZ")

    return start, end

def fetch_carbon_intensity():
    start, end = get_time_range()

    url = f"https://api.carbonintensity.org.uk/intensity/{start}/{end}"

    response = requests.get(url, timeout=10)
    response.raise_for_status()

    return response.json()