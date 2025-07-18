// Base URL of the backend authentication API
const BASE_URL = "http://localhost:3000/api1/auth";

/**
 * Sends a POST request to log in a user.
 *
 * - Sends email and password as JSON in the request body.
 * - `credentials: "include"` ensures that cookies (such as the JWT token)
 *   are sent and received with the request – crucial for session handling.
 *
 * On success: returns user data (e.g., name, email).
 * On failure: throws an error.
 */
export const login = async (email: string, password: string) => {
    const response = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // Include cookies in request (important for auth!)
        body: JSON.stringify({ email, password }), // Send login credentials
    });

    // If login failed (e.g., 401), throw an error
    if (!response.ok) {
        throw new Error("Login failed");
    }

    // Return parsed JSON response from server (e.g., user info)
    return await response.json();
}

/**
 * Sends a POST request to register a new user.
 *
 * - Sends username, email, and password to the backend.
 * - If registration succeeds, the backend also sets the auth token cookie.
 *
 * On success: returns created user data.
 * On failure: throws an error.
 */
export const register = async (username: string, email: string, password: string) => {
    const response = await fetch(`${BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include", // Ensures auth token is received via cookies
        body: JSON.stringify({ username, email, password }), // Send registration data
    });

    if (!response.ok) {
        throw new Error("Registration failed");
    }

    return await response.json();
};
