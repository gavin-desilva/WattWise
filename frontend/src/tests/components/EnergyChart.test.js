import { render, screen, fireEvent } from "@testing-library/react";
import { EnergyChart } from "../../components/EnergyChart";

jest.mock("recharts", () => ({
    ResponsiveContainer: ({ children }) => (
        <div data-testid="responsive-container">{children}</div>
    ),
    LineChart: ({ children }) => <div data-testid="line-chart">{children}</div>,
    Line: ({ name, dataKey, yAxisId }) => (
        <div
            data-testid={`line-${dataKey}`}
            data-name={name}
            data-yaxis={yAxisId}
        />
    ),
    YAxis: ({ yAxisId, orientation }) => (
        <div
            data-testid={`yaxis-${yAxisId}`}
            data-orientation={orientation || "left"}
        />
    ),
    ReferenceLine: ({ yAxisId, y }) => (
        <div data-testid={`refline-${yAxisId}`} data-y={y} />
    ),
    XAxis: () => null,
    CartesianGrid: () => null,
    Tooltip: () => null,
    Legend: () => null,
}));

describe("EnergyChart", () => {
    const mockCarbonPeriods = [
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
    ];

    const mockElectricityPrices = [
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

    test("renders title, 24h averages, and defaults to Both lines in % vs Avg mode", () => {
        render(
            <EnergyChart
                carbonPeriods={mockCarbonPeriods}
                electricityPrices={mockElectricityPrices}
            />
        );

        expect(
            screen.getByText("24-Hour Carbon vs Electricity Price")
        ).toBeInTheDocument();
        expect(
            screen.getByText(/150 gCO2\/kWh \| 20 p\/kWh/)
        ).toBeInTheDocument();

        // Both percentage lines + shared 0% reference line rendered by default
        expect(screen.getByTestId("line-carbonPct")).toBeInTheDocument();
        expect(screen.getByTestId("line-pricePct")).toBeInTheDocument();
        expect(screen.getByTestId("refline-relative")).toHaveAttribute(
            "data-y",
            "0"
        );
    });

    test("toggles between Carbon only, Price only, and Both", () => {
        render(
            <EnergyChart
                carbonPeriods={mockCarbonPeriods}
                electricityPrices={mockElectricityPrices}
            />
        );

        fireEvent.click(screen.getByRole("button", { name: "Carbon" }));
        expect(screen.getByTestId("line-carbonPct")).toBeInTheDocument();
        expect(screen.queryByTestId("line-pricePct")).not.toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Price" }));
        expect(screen.queryByTestId("line-carbonPct")).not.toBeInTheDocument();
        expect(screen.getByTestId("line-pricePct")).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button", { name: "Both" }));
        expect(screen.getByTestId("line-carbonPct")).toBeInTheDocument();
        expect(screen.getByTestId("line-pricePct")).toBeInTheDocument();
    });

    test("switches to Actual Values mode with dual Y-axes and average reference lines", () => {
        render(
            <EnergyChart
                carbonPeriods={mockCarbonPeriods}
                electricityPrices={mockElectricityPrices}
            />
        );

        fireEvent.click(screen.getByRole("button", { name: "Actual Values" }));

        expect(screen.getByTestId("line-carbon")).toBeInTheDocument();
        expect(screen.getByTestId("line-price")).toBeInTheDocument();
        expect(screen.getByTestId("yaxis-carbon")).toHaveAttribute(
            "data-orientation",
            "left"
        );
        expect(screen.getByTestId("yaxis-price")).toHaveAttribute(
            "data-orientation",
            "right"
        );
        expect(screen.getByTestId("refline-carbon")).toHaveAttribute(
            "data-y",
            "150"
        );
        expect(screen.getByTestId("refline-price")).toHaveAttribute(
            "data-y",
            "20"
        );

        // Switching back to % vs Avg restores percentage lines
        fireEvent.click(screen.getByRole("button", { name: "% vs Avg" }));
        expect(screen.getByTestId("line-carbonPct")).toBeInTheDocument();
        expect(screen.getByTestId("line-pricePct")).toBeInTheDocument();
    });

    test("shows N/A for averages when price data is empty", () => {
        render(
            <EnergyChart
                carbonPeriods={mockCarbonPeriods}
                electricityPrices={[]}
            />
        );

        expect(
            screen.getByText(/150 gCO2\/kWh \| N\/A/)
        ).toBeInTheDocument();
    });
});