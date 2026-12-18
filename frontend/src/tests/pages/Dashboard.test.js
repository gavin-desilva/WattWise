import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { Dashboard } from "../../pages/Dashboard";
import { getCarbonIntensity } from "../../services/carbonServices";
import { MemoryRouter } from "react-router-dom";
import { getElectricityPrices } from "../../services/electricityService";
import { getRecommendation } from "../../services/recommendationServices";

jest.mock("../../services/recommendationServices");
jest.mock("../../services/carbonServices");
jest.mock("../../services/electricityService");

describe("Dashboard", () => {

    const mockData = {
        data: [
            {
                from: "2026-12-16T10:00:00Z",
                to: "2026-12-16T10:30:00Z",
                intensity: {
                    forecast: 120,
                    index: "moderate"
                }
            },
            {
                from: "2026-12-16T10:30:00Z",
                to: "2026-12-16T11:00:00Z",
                intensity: {
                    forecast: 80,
                    index: "low"
                }
            },
            {
                from: "2026-12-16T11:00:00Z",
                to: "2026-12-16T11:30:00Z",
                intensity: {
                    forecast: 200,
                    index: "high"
                }
            }
        ]
    };

    const mockElectricityData = {
        tariff: "Agile Octopus (London - Region C)",
        prices: [
            {
                valid_from: "2026-12-16T10:00:00Z",
                valid_to: "2026-12-16T10:30:00Z",
                price_inc_vat: 15.2,
            },
            {
                valid_from: "2026-12-16T10:30:00Z",
                valid_to: "2026-12-16T11:00:00Z",
                price_inc_vat: 22.8,
            },
        ],
    };

    const mockRecommendations = [
    {
        from: "2026-12-16T10:00:00Z",
        to: "2026-12-16T10:30:00Z",
        price: 15.2,
        carbon_intensity: 120,
        price_score: 100,
        carbon_score: 100,
        overall_score: 100
    }
];

    beforeEach(() => {
        jest.clearAllMocks();
        getElectricityPrices.mockResolvedValue(mockElectricityData);
        getRecommendation.mockResolvedValue(mockRecommendations);
    });

    test("displays loading message while fetching carbon data", () => {

        getCarbonIntensity.mockReturnValue(new Promise(() => {}));
        getElectricityPrices.mockReturnValue(new Promise(() => {}));

        render(<MemoryRouter>
            <Dashboard />
        </MemoryRouter>);

        expect(
            screen.getByText("Loading carbon intensity...")
        ).toBeInTheDocument();

    });

    test("fetches carbon intensity data and displays it", async () => {

        getCarbonIntensity.mockResolvedValue(mockData);

        render(<MemoryRouter>
            <Dashboard />
        </MemoryRouter>);

        expect(
            await screen.findByText("Select a time")
        ).toBeInTheDocument();

        expect(screen.getByText("120 gCO2/kWh")).toBeInTheDocument();

        expect(getCarbonIntensity).toHaveBeenCalledTimes(1);

    });

    test("displays the current carbon intensity period", async () => {

        const currentTime = new Date();

        const currentPeriod = {
            from: new Date(currentTime.getTime() - 10 * 60 * 1000).toISOString(),
            to: new Date(currentTime.getTime() + 20 * 60 * 1000).toISOString(),
            intensity: {
                forecast: 150,
                index: "moderate"
            }
        };

        getCarbonIntensity.mockResolvedValue({
            data: [mockData.data[0], currentPeriod, mockData.data[2]]
        });

        render(<MemoryRouter>
            <Dashboard />
        </MemoryRouter>);

        expect(
            await screen.findByText("150 gCO2/kWh")
        ).toBeInTheDocument();

    });

    test("updates carbon intensity when a different time is selected", async () => {

        getCarbonIntensity.mockResolvedValue(mockData);

        render(<MemoryRouter>
            <Dashboard />
        </MemoryRouter>);

        const secondPeriodButton = await screen.findByRole("button", {
            name: "10:30"
        });

        fireEvent.click(secondPeriodButton);

        await waitFor(() => {
            expect(screen.getByText("80 gCO2/kWh")).toBeInTheDocument();
        });

    });

    test("handles API errors", async () => {

        const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});

        getCarbonIntensity.mockRejectedValue(new Error("API error"));
        getElectricityPrices.mockRejectedValue(new Error("Electricity API error"));

        render(<MemoryRouter>
            <Dashboard />
        </MemoryRouter>);

        await waitFor(() => {
            expect(consoleError).toHaveBeenCalledWith(
                expect.any(Error)
            );
        });

        expect(
            screen.getByText("Loading carbon intensity...")
        ).toBeInTheDocument();

        consoleError.mockRestore();

    });

    test("still displays carbon intensity if octopus API fails", async () => {
        const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});

        getCarbonIntensity.mockResolvedValue(mockData);
        getElectricityPrices.mockRejectedValue(new Error("Electricity API error"));

        render(<MemoryRouter>
            <Dashboard />
        </MemoryRouter>);

        expect(await screen.findByText("120 gCO2/kWh")).toBeInTheDocument();
        expect(screen.getByText("Unavailable")).toBeInTheDocument();
        expect(consoleError).toHaveBeenCalledWith(expect.any(Error));

        consoleError.mockRestore();
    });

    test("displays electricity price and updates when a different time slot is selected", async () => {
        getCarbonIntensity.mockResolvedValue(mockData);

        render(<MemoryRouter>
            <Dashboard />
        </MemoryRouter>);

        expect(await screen.findByText("15.2 p/kWh")).toBeInTheDocument();

        const nextSlotButton = screen.getByRole("button", { name: "10:30" });
        fireEvent.click(nextSlotButton);

        expect(screen.getByText("22.8 p/kWh")).toBeInTheDocument();
    });

    test("renders the 24-hour energy comparison graph", async () => {
        getCarbonIntensity.mockResolvedValue(mockData);

        render(<MemoryRouter>
            <Dashboard />
        </MemoryRouter>);

        expect(
            await screen.findByText("24-Hour Carbon vs Electricity Price")
        ).toBeInTheDocument();
        expect(screen.getByText(/19 p\/kWh/)).toBeInTheDocument();
    });


    test("fetches recommendations using carbon and electricity data", async () => {

        getCarbonIntensity.mockResolvedValue(mockData);

        render(
            <MemoryRouter>
                <Dashboard />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(getRecommendation).toHaveBeenCalledTimes(1);
        });

        expect(getRecommendation).toHaveBeenCalledWith(
            mockData.data,
            mockElectricityData.prices
        );

    });

    test("displays recommendations returned by the API", async () => {

        getCarbonIntensity.mockResolvedValue(mockData);

        render(
            <MemoryRouter>
                <Dashboard />
            </MemoryRouter>
        );

        expect(
            await screen.findByText("Recommended Times")
        ).toBeInTheDocument();

        expect(screen.getByText("Best time")).toBeInTheDocument();

        expect(screen.getByText("15.2p/kWh")).toBeInTheDocument();

        expect(screen.getByText("120 gCO₂/kWh")).toBeInTheDocument();

    });

    test("displays a message when no recommendations are returned", async () => {

        getCarbonIntensity.mockResolvedValue(mockData);
        getRecommendation.mockResolvedValueOnce([]);

        render(
            <MemoryRouter>
                <Dashboard />
            </MemoryRouter>
        );

        expect(
            await screen.findByText("No recommendations available.")
        ).toBeInTheDocument();

    });

    test("handles errors when fetching recommendations", async () => {

        const consoleError = jest.spyOn(console, "error")
            .mockImplementation(() => {});

        getCarbonIntensity.mockResolvedValue(mockData);
        getRecommendation.mockRejectedValueOnce(
            new Error("Recommendation API error")
        );

        render(
            <MemoryRouter>
                <Dashboard />
            </MemoryRouter>
        );

        await waitFor(() => {
            expect(consoleError).toHaveBeenCalledWith(
                expect.any(Error)
            );
        });

        consoleError.mockRestore();

    });


});