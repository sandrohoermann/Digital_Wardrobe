import { useState } from 'react';
import email_icon from "../components/assets/email.png";
import padlock_icon from "../components/assets/padlock.png";

const Login = () => {
    // React state hooks to manage user input for email and password
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    /**
     * Handles the login form submission
     * - Checks that both email and password fields are filled
     * - Sends login data to the backend API
     * - Handles server response including success and error cases
     */
    const handleSubmit = async () => {
        // Basic client-side validation for empty fields
        if (!email || !password) {
            alert("Please fill in all fields");
            return;
        }

        const payload = { email, password };

        try {
            // Send POST request to the login endpoint
            const response = await fetch(`http://localhost:3000/api1/auth/login`, {
                method: "POST",
                credentials: "include", // Important for sending/receiving cookies (e.g., HttpOnly JWT)
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            // If the response is not OK (e.g., 401 Unauthorized)
            if (!response.ok) {
                // Sometimes the error message might not be JSON, so read it as plain text
                const errortext = await response.text();
                alert("Error: " + errortext);
                return;
            }

            // Parse the response JSON (usually user info or success message)
            const data = await response.json();

            // Notify user of successful login
            alert(`Login successful`);
            console.log("Server response: ", data);

            // Redirect user to the home page after login
            window.document.location.href = "Home";

        } catch (error) {
            // Catch network or unexpected errors during the fetch call
            console.error("Error at Request: ", error);
            alert("An error occurred");
        }
    };

    return (
        <div className="container">
            <div className="header">
                <div className="text">Login</div>
                <div className="underline"></div>
            </div>

            <div className="inputs">
                {/* Email input field with icon */}
                <div className="input">
                    <img src={email_icon} alt="email icon" />
                    <input
                        type="email"
                        placeholder="Email"
                        id="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </div>

                {/* Password input field with icon */}
                <div className="input">
                    <img src={padlock_icon} alt="password icon" />
                    <input
                        type="password"
                        placeholder="Password"
                        id="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                </div>
            </div>

            <div className="submit-container">
                <a href="/sign-up">Don't have an account yet? Click here</a>
                {/* Submit button styled as a div with click handler */}
                <div className="submit-login" onClick={handleSubmit}>Submit</div>
            </div>
        </div>
    );
};

export default Login;
