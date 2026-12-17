import { Link } from "react-router-dom";


export function HomePage() {
    return (
        <div className="home-page">
            <h1>Welcome to WattWise!</h1>
            <p>Find the cheapest and greenest times to use electricity</p>
            <div className="home-actions">
                <Link to="/register" className="btn btn-primary">Sign Up</Link>
                {/* <Link to="/login" class="btn btn-secondary">Log In</a> */}
            </div>
        </div>
    );
}