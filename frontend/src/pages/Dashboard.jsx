import { useState, useEffect } from "react";
import { getCarbonIntensity } from "../services/carbonServices";
import { CarbonIntensity } from "../components/CarbonIntensity";
import { IntensityTimeline } from "../components/IntensityTimeline";
import NavBar from "../components/NavBar";

export function Dashboard() {

    const [carbonData, setCarbonData] = useState(null);
    const [selectedPeriod, setSelectedPeriod] = useState(null);

    useEffect(() => {

        async function fetchData() {

            try {
                const data = await getCarbonIntensity();

                setCarbonData(data);

                // Initially select the current period
                const currentTime = new Date();

                const currentPeriod = data.data.find((period) => {
                    return (
                        new Date(period.from) <= currentTime &&
                        new Date(period.to) > currentTime
                    );
                });

                setSelectedPeriod(currentPeriod || data.data[0]);

            } catch (error) {
                console.error(error);
            }
        }

        fetchData();

    }, []);

    if (!carbonData || !selectedPeriod) {
        return <p>Loading carbon intensity...</p>;
    }

    return (
        <>
        <NavBar/>
        <div className="container mt-5">

            <CarbonIntensity period={selectedPeriod} />

            <IntensityTimeline
                periods={carbonData.data}
                selectedPeriod={selectedPeriod}
                onSelectPeriod={setSelectedPeriod}
            />

        </div>
        </>
    );
}
