const BASE_URL = "http://localhost:3000/api1/auth";

export const login = async (email: string, password: string) => {
    const response = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
    });

    if (!response.ok) {
        throw new Error("Login failed");
    }

    return await response.json();
}

export const register = async (username: string, email: string, password: string) => {
    const response = await fetch(`${BASE_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ username, email, password }),
    });

    if (!response.ok) {
        throw new Error("Registration failed");
    }

    return await response.json();
};
