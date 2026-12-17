import { render, screen } from "@testing-library/react";
import { ElectricityPrice } from "../../components/ElectricityPrice";

describe("ElectricityPrice", () => {
    const mockPeriod = {
        from: "2026-12-17T14:00Z",
        to: "2026-12-17T14:30Z",
    };

    const mockPriceSlot = {
        valid_from: "2026-12-17T14:00:00Z",
        valid_to: "2026-12-17T14:30:00Z",
        price_inc_vat: 18.45,
    };

    test("renders tariff name, price, and formatted time when priceSlot is provided", () => {
        render(
            <ElectricityPrice
                tariff="Agile Octopus (London - Region C)"
                priceSlot={mockPriceSlot}
                selectedPeriod={mockPeriod}
            />
        );

        const expectedTime = new Date(mockPeriod.from).toLocaleTimeString(
            "en-GB",
            { hour: "2-digit", minute: "2-digit" }
        );

        expect(screen.getByText("Electricity Price")).toBeInTheDocument();
        expect(
            screen.getByText("Agile Octopus (London - Region C)")
        ).toBeInTheDocument();
        expect(screen.getByText("18.45 p/kWh")).toBeInTheDocument();
        expect(screen.getByText(expectedTime)).toBeInTheDocument();
    });

    test("renders 'Unavailable' when priceSlot is missing", () => {
        render(
            <ElectricityPrice
                tariff="Agile Octopus (London - Region C)"
                priceSlot={undefined}
                selectedPeriod={mockPeriod}
            />
        );

        expect(screen.getByText("Unavailable")).toBeInTheDocument();
    });
});