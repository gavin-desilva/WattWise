import { BACKEND_URL } from "../config";

const BASE_URL = BACKEND_URL || "http://127.0.0.1:8000";

export async function getElectricityPrices() {
    const response = await fetch(`${BASE_URL}/api/electricityprices/`);

    if (!response.ok) {
        throw new Error("Unable to retrieve electricity price data");
    }

    return await response.json();
}