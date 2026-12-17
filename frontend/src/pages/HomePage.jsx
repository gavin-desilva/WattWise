import { Link } from "react-router-dom";
import NavBar from "../components/NavBar";


export function HomePage() {
    return (
        <>
        <NavBar/>
        <div className="home-page">
            <h1>Welcome to WattWise!</h1>
            <p>Find the cheapest and greenest times to use electricity</p>
            <div className="home-actions">
                <Link to="/register" className="btn btn-primary">Sign Up</Link>
                <Link to="/login" class="btn btn-secondary">Log In</Link>
            </div>
        </div>
        </>
    );
}