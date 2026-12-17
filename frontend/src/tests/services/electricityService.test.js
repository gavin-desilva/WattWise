import { getElectricityPrices } from "../../services/electricityService";

describe("getElectricityPrices", () => {
    beforeEach(() => {
        global.fetch = jest.fn();
    });

    afterEach(() => {
        jest.resetAllMocks();
    });

    test("fetches and returns electricity price data when response is ok", async () => {
        const mockData = {
            tariff: "Agile Octopus (London - Region C)",
            prices: [
                {
                    valid_from: "2026-12-17T14:00:00Z",
                    valid_to: "2026-12-17T14:30:00Z",
                    price_inc_vat: 15.2,
                },
            ],
        };

        global.fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => mockData,
        });

        const result = await getElectricityPrices();

        expect(global.fetch).toHaveBeenCalledWith(
            expect.stringContaining("/api/electricityprices/")
        );
        expect(result).toEqual(mockData);
    });

    test("throws an error when response is not ok", async () => {
        global.fetch.mockResolvedValueOnce({
            ok: false,
        });

        await expect(getElectricityPrices()).rejects.toThrow(
            "Unable to retrieve electricity price data"
        );
    });
});