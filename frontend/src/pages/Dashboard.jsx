
import { useState, useEffect } from "react";
import { getCarbonIntensity } from "../services/carbonServices";
import { CarbonIntensity } from "../components/CarbonIntensity";
import { IntensityTimeline } from "../components/IntensityTimeline";
import { getRecommendation } from "../services/recommendationServices";
import { Recommendation } from "../components/Recommendation";

export function Dashboard() {

    const [carbonData, setCarbonData] = useState(null);
    const [selectedPeriod, setSelectedPeriod] = useState(null);
    const [recommendation, setRecommendation] = useState([]);
    const electricityData = [{
      "valid_from": "2026-12-17T06:00:00Z",
      "valid_to": "2026-12-17T06:30:00Z",
      "value_inc_vat": 18.50
    },
    {
      "valid_from": "2026-12-17T06:30:00Z",
      "valid_to": "2026-12-17T07:00:00Z",
      "value_inc_vat": 16.20
    },
    {
      "valid_from": "2026-12-17T07:00:00Z",
      "valid_to": "2026-12-17T07:30:00Z",
      "value_inc_vat": 22.40
    },
    {
      "valid_from": "2026-12-17T07:30:00Z",
      "valid_to": "2026-12-17T08:00:00Z",
      "value_inc_vat": 28.70
    },
    {
      "valid_from": "2026-12-17T08:00:00Z",
      "valid_to": "2026-12-17T08:30:00Z",
      "value_inc_vat": 31.50
    },
    {
      "valid_from": "2026-12-17T08:30:00Z",
      "valid_to": "2026-12-17T09:00:00Z",
      "value_inc_vat": 24.80
    },
    {
      "valid_from": "2026-12-17T09:00:00Z",
      "valid_to": "2026-12-17T09:30:00Z",
      "value_inc_vat": 19.60
    },
    {
      "valid_from": "2026-12-17T09:30:00Z",
      "valid_to": "2026-12-17T10:00:00Z",
      "value_inc_vat": 14.30
    },
    {
      "valid_from": "2026-12-17T10:00:00Z",
      "valid_to": "2026-12-17T10:30:00Z",
      "value_inc_vat": 10.50
    },
    {
      "valid_from": "2026-12-17T10:30:00Z",
      "valid_to": "2026-12-17T11:00:00Z",
      "value_inc_vat": 7.80
    },
    {
      "valid_from": "2026-12-17T11:00:00Z",
      "valid_to": "2026-12-17T11:30:00Z",
      "value_inc_vat": 5.20
    },
    {
      "valid_from": "2026-12-17T11:30:00Z",
      "valid_to": "2026-12-17T12:00:00Z",
      "value_inc_vat": 3.50
    },
    {
      "valid_from": "2026-12-17T12:00:00Z",
      "valid_to": "2026-12-17T12:30:00Z",
      "value_inc_vat": 1.80
    },
    {
      "valid_from": "2026-12-17T12:30:00Z",
      "valid_to": "2026-12-17T13:00:00Z",
      "value_inc_vat": -2.50
    },
    {
      "valid_from": "2026-12-17T13:00:00Z",
      "valid_to": "2026-12-17T13:30:00Z",
      "value_inc_vat": 2.80
    },
    {
      "valid_from": "2026-12-17T13:30:00Z",
      "valid_to": "2026-12-17T14:00:00Z",
      "value_inc_vat": 6.40
    },
    {
      "valid_from": "2026-12-17T14:00:00Z",
      "valid_to": "2026-12-17T14:30:00Z",
      "value_inc_vat": 9.80
    },
    {
      "valid_from": "2026-12-17T14:30:00Z",
      "valid_to": "2026-12-17T15:00:00Z",
      "value_inc_vat": 13.20
    },
    {
      "valid_from": "2026-12-17T15:00:00Z",
      "valid_to": "2026-12-17T15:30:00Z",
      "value_inc_vat": 20.50
    },
    {
      "valid_from": "2026-12-17T15:30:00Z",
      "valid_to": "2026-12-17T16:00:00Z",
      "value_inc_vat": 26.80
    },
    {
      "valid_from": "2026-12-17T16:00:00Z",
      "valid_to": "2026-12-17T16:30:00Z",
      "value_inc_vat": 29.40
    },
    {
      "valid_from": "2026-12-17T16:30:00Z",
      "valid_to": "2026-12-17T17:00:00Z",
      "value_inc_vat": 32.60
    },
    {
      "valid_from": "2026-12-17T17:00:00Z",
      "valid_to": "2026-12-17T17:30:00Z",
      "value_inc_vat": 35.20
    },
    {
      "valid_from": "2026-12-17T17:30:00Z",
      "valid_to": "2026-12-17T18:00:00Z",
      "value_inc_vat": 38.50
    }]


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

    useEffect(() => {
        async function postCarbonElectricityData() {
            if (carbonData && electricityData) {
                //console.log(carbonData.data)
                //console.log(electricityData)
            const data = await getRecommendation(carbonData.data, electricityData);
            console.log(data)
            setRecommendation(data)
        }
        }
        postCarbonElectricityData()

    }, [carbonData])

    if (!carbonData || !selectedPeriod) {
        return <p>Loading carbon intensity...</p>;
    }

    return (
        <div className="container mt-5">

            <Recommendation recommendation={recommendation} />

            <CarbonIntensity period={selectedPeriod} />

            <IntensityTimeline
                periods={carbonData.data}
                selectedPeriod={selectedPeriod}
                onSelectPeriod={setSelectedPeriod}
            />

        </div>
    );
}
