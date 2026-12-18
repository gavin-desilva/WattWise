const LOCAL_HOST = "http://127.0.0.1:8000/";


export async function getRecommendation(carbonData, electricityData) {

    const response = await fetch(
        `${LOCAL_HOST}api/recommendations/`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                carbon_data: carbonData,
                electricity_data: electricityData
            })
        }
    );

    if (!response.ok) {
        throw new Error("Unable to retrieve carbon data");
    }

    const recommendations = await response.json();

    return recommendations;
}