import React, { useRef, useEffect } from "react";

export function IntensityTimeline({ periods, selectedPeriod, onSelectPeriod }) {

    const timelineRef = useRef(null);
    const currentPeriodRef = useRef(null);

    useEffect(() => {
        if (timelineRef.current && currentPeriodRef.current) {
            const timeline = timelineRef.current;
            const currentPeriod = currentPeriodRef.current;

            timeline.scrollLeft =
                currentPeriod.offsetLeft
                - timeline.offsetWidth / 2
                + currentPeriod.offsetWidth / 2;
        }
    }, [periods]);

    const now = new Date();

    return (
        <div className="container">
            <h5>Select a time</h5>

            <div
                ref={timelineRef}
                className="d-flex gap-2 overflow-auto py-3"
            >

                {periods.map((period) => {

                    const isCurrentPeriod =
                        new Date(period.from) <= now &&
                        new Date(period.to) > now;

                    return (
                        <button
                            key={period.from}
                            ref={isCurrentPeriod ? currentPeriodRef : null}
                            onClick={() => onSelectPeriod(period)}
                            className={`btn flex-shrink-0 ${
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
                    );
                })}

            </div>
        </div>
    );
}