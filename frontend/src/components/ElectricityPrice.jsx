export function ElectricityPrice({ tariff, priceSlot, selectedPeriod }) {
    const formattedTime = selectedPeriod
        ? new Date(selectedPeriod.from).toLocaleTimeString("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
        })
        : "";

    return (
        <div className="card shadow-sm text-center p-4 h-100">
            <h2>Electricity Price</h2>

            <h3>{tariff}</h3>

            <h1>
                {priceSlot
                    ? `${priceSlot.price_inc_vat} p/kWh`
                    : "Unavailable"}
            </h1>

            <p>{formattedTime}</p>
        </div>
    );
}