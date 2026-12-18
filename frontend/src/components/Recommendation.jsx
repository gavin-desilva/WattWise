export function Recommendation(props) {

    const recommendations = props.recommendation || [];

    if (recommendations.length === 0) {
        return (
            <div className="alert alert-info">
                No recommendations available.
            </div>
        );
    }

    return (
        <div className="container-fluid">

            <h3 className="mb-3">
                Recommended Times
            </h3>

            <div className="row g-3">

                {recommendations.slice(0, 3).map((period, index) => (

                    <div className="col-12 col-md-6 col-lg-4"
                         key={`${period.from}-${period.to}`}>

                        <div className="card h-100 shadow-sm">

                            <div className="card-body">

                                <div className="d-flex justify-content-between align-items-center mb-3">

                                    <h5 className="card-title mb-0">
                                        {new Date(period.from).toLocaleTimeString("en-GB", {
                                            hour: "2-digit",
                                            minute: "2-digit"
                                        })}
                                        {" - "}
                                        {new Date(period.to).toLocaleTimeString("en-GB", {
                                            hour: "2-digit",
                                            minute: "2-digit"
                                        })}
                                    </h5>

                                    {index === 0 && (
                                        <span className="badge bg-success">
                                            Best time
                                        </span>
                                    )}

                                </div>

                                <h2 className="text-success">
                                    {period.overall_score}
                                    <small className="text-muted fs-6">
                                        / 100
                                    </small>
                                </h2>

                                <div className="progress mb-3">
                                    <div
                                        className="progress-bar bg-success"
                                        role="progressbar"
                                        style={{
                                            width: `${period.overall_score}%`
                                        }}
                                    />
                                </div>

                                <hr />

                                <p className="mb-2">
                                    <strong>Electricity price:</strong>
                                    {" "}
                                    {period.price}p/kWh
                                </p>

                                <p className="mb-2">
                                    <strong>Carbon intensity:</strong>
                                    {" "}
                                    {period.carbon_intensity} gCO₂/kWh
                                </p>

                                <p className="text-muted small mb-0">
                                    Price score: {period.price_score}/100
                                    <br />
                                    Carbon score: {period.carbon_score}/100
                                </p>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
}