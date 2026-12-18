
import { render, screen } from "@testing-library/react";
import { Recommendation } from "../../components/Recommendation";

describe("Recommendation component", () => {

    const mockRecommendations = [
        {
            from: "2026-12-18T10:00:00Z",
            to: "2026-12-18T10:30:00Z",
            overall_score: 95,
            price: 12.5,
            carbon_intensity: 80,
            price_score: 90,
            carbon_score: 100
        },
        {
            from: "2026-12-18T11:00:00Z",
            to: "2026-12-18T11:30:00Z",
            overall_score: 85,
            price: 14.2,
            carbon_intensity: 100,
            price_score: 80,
            carbon_score: 90
        },
        {
            from: "2026-12-18T12:00:00Z",
            to: "2026-12-18T12:30:00Z",
            overall_score: 75,
            price: 16.5,
            carbon_intensity: 120,
            price_score: 70,
            carbon_score: 80
        },
        {
            from: "2026-12-18T13:00:00Z",
            to: "2026-12-18T13:30:00Z",
            overall_score: 65,
            price: 18.5,
            carbon_intensity: 140,
            price_score: 60,
            carbon_score: 70
        }
    ];

    test("displays a message when there are no recommendations", () => {
        render(<Recommendation recommendation={[]} />);

        expect(
            screen.getByText("No recommendations available.")
        ).toBeInTheDocument();
    });

    test("displays a message when recommendation prop is missing", () => {
        render(<Recommendation />);

        expect(
            screen.getByText("No recommendations available.")
        ).toBeInTheDocument();
    });

    test("displays the recommended times heading", () => {
        render(
            <Recommendation recommendation={mockRecommendations} />
        );

        expect(
            screen.getByText("Recommended Times")
        ).toBeInTheDocument();
    });

    test("displays recommendation details", () => {
        render(
            <Recommendation recommendation={mockRecommendations} />
        );

        expect(screen.getByText("95")).toBeInTheDocument();
        expect(screen.getByText("12.5p/kWh")).toBeInTheDocument();
        expect(screen.getByText("80 gCO₂/kWh")).toBeInTheDocument();

        expect(screen.getByText("Price score: 90/100Carbon score: 100/100")).toBeInTheDocument();

    });

    test("displays Best time badge on the first recommendation only", () => {
        render(
            <Recommendation recommendation={mockRecommendations} />
        );

        const badges = screen.getAllByText("Best time");

        expect(badges).toHaveLength(1);
    });

    test("only displays the first three recommendations", () => {
        render(
            <Recommendation recommendation={mockRecommendations} />
        );

        expect(screen.getByText("95")).toBeInTheDocument();
        expect(screen.getByText("85")).toBeInTheDocument();
        expect(screen.getByText("75")).toBeInTheDocument();

        expect(screen.queryByText("65")).not.toBeInTheDocument();
    });

    test("sets the progress bar width using the overall score", () => {
        render(
            <Recommendation recommendation={mockRecommendations} />
        );

        const progressBars = screen.getAllByRole("progressbar");

        expect(progressBars[0]).toHaveStyle({ width: "95%" });
        expect(progressBars[1]).toHaveStyle({ width: "85%" });
        expect(progressBars[2]).toHaveStyle({ width: "75%" });
    });

});
