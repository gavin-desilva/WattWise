const LOCAL_HOST = "http://127.0.0.1:8000/";


export async function getCarbonIntensity() {

    const response = await fetch(
        `${LOCAL_HOST}api/carbonintensity/`
    );

    if (!response.ok) {
        throw new Error("Unable to retrieve carbon data");
    }

    const data = await response.json();

    return data;
}