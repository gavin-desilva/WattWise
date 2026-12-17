import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userLogin } from "../services/userServices";

export function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        if (!username.trim() || !password.trim()) {
            setError("All details are required!");
            return;
        }
        try {
            const { response, data } = await userLogin(
                username,
                password
            );

            if (response.ok) {
                localStorage.setItem("token", data.access);
                navigate("/"); // update this to /dashboard when ready
            } else {
                setError(
                    "Incorrect username or password, please try again."
                );
            }
        } catch (err) {
            console.log(err);
            setError("Unable to connect to the server, please try again.");
        }
    }

    return (
        <>
            <div className="form-container">
                <div className="form-card">
                    <h2>Log into WattWise</h2>
                    {error && <p className="error-message">{error}</p>}
                    <form className="form" onSubmit={handleSubmit}>
                        <label htmlFor="username">Username:</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <label htmlFor="password">Password:</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <input role="submit-button" id="submit" type="submit" value="Log in"/>
                        <Link to="/register">Don't have an account?</Link>
                    </form>
                </div>
            </div>
        </>
    )
}