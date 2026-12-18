import { getRecommendation } from "../../services/recommendationServices";

describe("getRecommendation", () => {

    const mockCarbonData = [
        {
            from: "2026-12-16T10:00Z",
            to: "2026-12-16T10:30Z",
            intensity: {
                forecast: 120,
                index: "moderate"
            }
        }
    ];

    const mockElectricityData = [
        {
            valid_from: "2026-12-16T10:00Z",
            valid_to: "2026-12-16T10:30Z",
            price_inc_vat: 15.2
        }
    ];

    const mockRecommendations = [
        {
            from: "2026-12-16T10:00Z",
            to: "2026-12-16T10:30Z",
            price: 15.2,
            carbon_intensity: 120,
            price_score: 100,
            carbon_score: 100,
            overall_score: 100
        }
    ];

    beforeEach(() => {
        global.fetch = jest.fn();
    });

    test("returns recommendations when request is successful", async () => {

        global.fetch.mockResolvedValue({
            ok: true,
            json: () => Promise.resolve(mockRecommendations)
        });

        const result = await getRecommendation(
            mockCarbonData,
            mockElectricityData
        );

        expect(fetch).toHaveBeenCalledWith(
            "http://127.0.0.1:8000/api/recommendations/",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    carbon_data: mockCarbonData,
                    electricity_data: mockElectricityData
                })
            }
        );

        expect(result).toEqual(mockRecommendations);
    });

    test("throws an error when the request is unsuccessful", async () => {

        global.fetch.mockResolvedValue({
            ok: false
        });

        await expect(
            getRecommendation(mockCarbonData, mockElectricityData)
        ).rejects.toThrow("Unable to retrieve carbon data");
    });
});
