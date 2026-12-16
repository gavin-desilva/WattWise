import { getCarbonIntensity } from "../../services/carbonServices";


describe("getCarbonIntensity", () => {

    test("returns carbon intensity data when request is successful", async () => {

        const mockData = {
            data: [
                {
                    from: "2026-12-16T10:00Z",
                    to: "2026-12-16T10:30Z",
                    intensity: {
                        forecast: 120,
                        index: "moderate"
                    }
                }
            ]
        };

        global.fetch = jest.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve(mockData)
            })
        );

        const result = await getCarbonIntensity();

        expect(fetch).toHaveBeenCalledWith(
            "http://127.0.0.1:8000/api/carbonintensity/"
        );

        expect(result).toEqual(mockData);
    });
});