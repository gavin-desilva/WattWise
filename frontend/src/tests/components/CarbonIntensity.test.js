import { render, screen } from "@testing-library/react";
import { CarbonIntensity } from "../../components/CarbonIntensity";

describe("CarbonIntensity", () => {

    const mockPeriod = {
        from: "2026-12-16T10:00:00Z",
        to: "2026-12-16T10:30:00Z",
        intensity: {
            forecast: 120,
            index: "moderate"
        }
    };

    test("renders the Carbon Intensity heading", () => {
        render(<CarbonIntensity period={mockPeriod} />);

        expect(
            screen.getByRole("heading", { name: "Carbon Intensity" })
        ).toBeInTheDocument();
    });

    test("displays the carbon intensity index", () => {
        render(<CarbonIntensity period={mockPeriod} />);

        expect(screen.getByText("moderate")).toBeInTheDocument();
    });

    test("displays the carbon intensity forecast", () => {
        render(<CarbonIntensity period={mockPeriod} />);

        expect(screen.getByText("120 gCO2/kWh")).toBeInTheDocument();
    });

    test("displays the correct time", () => {
        render(<CarbonIntensity period={mockPeriod} />);

        const expectedTime = new Date(mockPeriod.from).toLocaleTimeString(
            "en-GB",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

        expect(screen.getByText(expectedTime)).toBeInTheDocument();
    });

});