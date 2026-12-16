import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { IntensityTimeline } from "../../components/IntensityTimeline";

describe("IntensityTimeline", () => {

    const mockPeriods = [
        {
            from: "2026-12-16T10:00:00Z",
            to: "2026-12-16T10:30:00Z",
            intensity: { forecast: 120, index: "moderate" }
        },
        {
            from: "2026-12-16T10:30:00Z",
            to: "2026-12-16T11:00:00Z",
            intensity: { forecast: 80, index: "low" }
        },
        {
            from: "2026-12-16T11:00:00Z",
            to: "2026-12-16T11:30:00Z",
            intensity: { forecast: 200, index: "high" }
        }
    ];

    const mockOnSelectPeriod = jest.fn();

    const selectedPeriod = mockPeriods[0];

    test("displays the Select a time heading", () => {
        render(
            <IntensityTimeline
                periods={mockPeriods}
                selectedPeriod={selectedPeriod}
                onSelectPeriod={mockOnSelectPeriod}
            />
        );

        expect(
            screen.getByRole("heading", { name: "Select a time" })
        ).toBeInTheDocument();
    });

    test("displays all available time periods", () => {
        render(
            <IntensityTimeline
                periods={mockPeriods}
                selectedPeriod={selectedPeriod}
                onSelectPeriod={mockOnSelectPeriod}
            />
        );

        expect(screen.getAllByRole("button")).toHaveLength(3);
    });

    test("highlights the selected period", () => {
        render(
            <IntensityTimeline
                periods={mockPeriods}
                selectedPeriod={selectedPeriod}
                onSelectPeriod={mockOnSelectPeriod}
            />
        );

        const buttons = screen.getAllByRole("button");

        expect(buttons[0]).toHaveClass("btn-primary");
        expect(buttons[1]).toHaveClass("btn-outline-secondary");
    });

    test("calls onSelectPeriod with the selected period when clicked", async () => {


        render(
            <IntensityTimeline
                periods={mockPeriods}
                selectedPeriod={selectedPeriod}
                onSelectPeriod={mockOnSelectPeriod}
            />
        );

        const buttons = screen.getAllByRole("button");

        userEvent.click(buttons[1]);

        expect(mockOnSelectPeriod).toHaveBeenCalledWith(mockPeriods[1]);
    });

});