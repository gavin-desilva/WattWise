import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { Dashboard } from "../../pages/Dashboard";
import { getCarbonIntensity } from "../../services/carbonServices";
import { MemoryRouter } from "react-router-dom";

jest.mock("../../services/carbonServices");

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

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("displays loading message while fetching carbon data", () => {

        getCarbonIntensity.mockReturnValue(new Promise(() => {}));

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

});