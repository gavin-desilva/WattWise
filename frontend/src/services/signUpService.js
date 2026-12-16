import { BACKEND_URL } from "../config";

export async function registerUser(username, email, password) {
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

    return { response, data };
}