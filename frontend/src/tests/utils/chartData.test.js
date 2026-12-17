import {
    calculateMean,
    calculatePercentFromMean,
    buildChartData,
} from "../../utils/chartData";

describe("chartData utilities", () => {
    describe("calculateMean", () => {
        test("calculates the mean rounded to 2 decimal places", () => {
            expect(calculateMean([10, 20, 25])).toBe(18.33);
        });

        test("returns null for an empty array", () => {
            expect(calculateMean([])).toBeNull();
        });
    });

    describe("calculatePercentFromMean", () => {
        test("calculates positive and negative percentage differences", () => {
            expect(calculatePercentFromMean(30, 20)).toBe(50);
            expect(calculatePercentFromMean(10, 20)).toBe(-50);
            expect(calculatePercentFromMean(20, 20)).toBe(0);
        });

        test("preserves direction when the mean is negative", () => {
            // -5p is higher (more expensive) than a -10p average
            expect(calculatePercentFromMean(-5, -10)).toBe(50);
        });

        test("returns null when value is missing or mean is 0", () => {
            expect(calculatePercentFromMean(null, 20)).toBeNull();
            expect(calculatePercentFromMean(15, 0)).toBeNull();
            expect(calculatePercentFromMean(15, null)).toBeNull();
        });
    });

    describe("buildChartData", () => {
        test("merges carbon and price slots by timestamp and leaves unpublished prices null", () => {
            const carbonPeriods = [
                {
                    from: "2026-12-16T10:00Z",
                    to: "2026-12-16T10:30Z",
                    intensity: { forecast: 100, index: "low" },
                },
                {
                    from: "2026-12-16T10:30Z",
                    to: "2026-12-16T11:00Z",
                    intensity: { forecast: 200, index: "high" },
                },
                {
                    from: "2026-12-16T11:00Z",
                    to: "2026-12-16T11:30Z",
                    intensity: { forecast: 150, index: "moderate" },
                },
            ];

            // Note: Octopus timestamps include ":00Z" and omit the 11:00 slot
            const electricityPrices = [
                {
                    valid_from: "2026-12-16T10:00:00Z",
                    valid_to: "2026-12-16T10:30:00Z",
                    price_inc_vat: 10,
                },
                {
                    valid_from: "2026-12-16T10:30:00Z",
                    valid_to: "2026-12-16T11:00:00Z",
                    price_inc_vat: 30,
                },
            ];

            const result = buildChartData(carbonPeriods, electricityPrices);

            expect(result.meanCarbon).toBe(150);
            expect(result.meanPrice).toBe(20); // Excludes the missing 11:00 slot
            expect(result.data).toHaveLength(3);

            expect(result.data[0]).toMatchObject({
                carbon: 100,
                price: 10,
                carbonPct: -33.3,
                pricePct: -50,
            });

            expect(result.data[1]).toMatchObject({
                carbon: 200,
                price: 30,
                carbonPct: 33.3,
                pricePct: 50,
            });

            expect(result.data[2]).toMatchObject({
                carbon: 150,
                price: null,
                carbonPct: 0,
                pricePct: null,
            });
        });

        test("handles empty arrays without crashing", () => {
            const result = buildChartData([], []);

            expect(result).toEqual({
                data: [],
                meanCarbon: null,
                meanPrice: null,
            });
        });
    });
});