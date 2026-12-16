import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BACKEND_URL } from "../config";

export function SignUpPage() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    
    const navigate = useNavigate();

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        if (!username.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
            setError("All details are required!");
            return;
        }

        const pattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!pattern.test(email)) {
            setError("Invalid email format!");
            return;
        }

        if (password.trim()) {
            if (password !== confirmPassword) {
                setError("Passwords do not match!");
                return;
            }
            if (password.length < 8 && !/[A-Z]/.test(password)) {
                setError("Password must be at least 8 characters long and contain at least 1 capital letter!");
                return;
            }
            if (password.length < 8) {
                setError("Password must be at least 8 characters long!");
                return;
            }
            if (!/[A-Z]/.test(password)) {
                setError("Password must contain at least 1 capital letter!");
                return;
            }
        }
        try {
            const response = await fetch(`${BACKEND_URL}/api/register/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password
                })
            });
            const data = await response.json();

            if (response.ok) {
                navigate("/"); // change to /login once built
            } else {
                setError(
                    data.email?.[0] ||
                    data.username?.[0] ||
                    data.password?.[0] ||
                    "Something went wrong, please try again."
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
                    <h2>Sign Up for WattWise</h2>
                    {error && <p className="error-message">{error}</p>}
                    <form className="form" onSubmit={handleSubmit}>
                        <label htmlFor="username">Username:</label>
                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <label htmlFor="email">Email:</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <div className="password-row">
                            <label htmlFor="password">Password:</label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <label htmlFor="confirm-password">Retype password:</label>
                            <input
                                id="confirm-password"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                        <input role="submit-button" id="submit" type="submit" value="Sign Up"/>
                        <Link to="/login">Already have an account?</Link>
                    </form>
                </div>
            </div>
        </>
    )
}