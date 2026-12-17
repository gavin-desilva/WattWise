
import React from "react";

export function IntensityTimeline({ periods, selectedPeriod, onSelectPeriod }) {

    return (
        <div className="container">
            <h5>Select a time</h5>

            <div className="d-flex gap-2 overflow-auto py-3">

                {periods.map((period) => (
                    <button
                        key={period.from}
                        onClick={() => onSelectPeriod(period)}
                        className={`btn ${
                            selectedPeriod?.from === period.from
                                ? "btn-primary"
                                : "btn-outline-secondary"
                        }`}
                    >
                        {new Date(period.from).toLocaleTimeString(
                            "en-GB",
                            {
                                hour: "2-digit",
                                minute: "2-digit"
                            }
                        )}
                    </button>
                ))}

            </div>
        </div>
    );
}

