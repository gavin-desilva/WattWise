export function calculateMean(values) {
    if (values.length === 0) return null;
    const sum = values.reduce((total, value) => total + value, 0);
    return Math.round((sum / values.length) * 100) / 100;
}

export function calculatePercentFromMean(value, mean) {
    if (value === null || value === undefined || mean === null || mean === 0) {
        return null;
    }
    // Math.abs(mean) keeps positive/negative direction accurate even if Agile prices go negative
    return Math.round(((value - mean) / Math.abs(mean)) * 1000) / 10;
}

export function buildChartData(carbonPeriods = [], electricityPrices = []) {
    // Map Octopus prices by numeric timestamp so "...T10:00Z" matches "...T10:00:00Z"
    const priceByTime = new Map(
        electricityPrices.map((slot) => [
            new Date(slot.valid_from).getTime(),
            slot.price_inc_vat,
        ])
    );

    const merged = carbonPeriods.map((period) => {
        const timestamp = new Date(period.from).getTime();
        const price = priceByTime.has(timestamp)
            ? priceByTime.get(timestamp)
            : null;

        return {
            time: new Date(period.from).toLocaleTimeString("en-GB", {
                hour: "2-digit",
                minute: "2-digit",
            }),
            carbon: period.intensity.forecast,
            price,
        };
    });

    const meanCarbon = calculateMean(
        merged.map((slot) => slot.carbon).filter((val) => val !== null)
    );
    const meanPrice = calculateMean(
        merged.map((slot) => slot.price).filter((val) => val !== null)
    );

    const data = merged.map((slot) => ({
        ...slot,
        carbonPct: calculatePercentFromMean(slot.carbon, meanCarbon),
        pricePct: calculatePercentFromMean(slot.price, meanPrice),
    }));

    return {
        data,
        meanCarbon,
        meanPrice,
    };
}