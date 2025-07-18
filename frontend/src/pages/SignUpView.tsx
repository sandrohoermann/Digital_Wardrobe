import './LoginSignup.css';
import { useState } from 'react';
import email_icon from "../components/assets/email.png";
import padlock_icon from "../components/assets/padlock.png";
import user_icon from "../components/assets/user.png";
import { validTLDs } from "../components/assets/validTLDs.ts";

const SignUpView = () => {
    // Local state variables to manage form input fields
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    /**
     * Called when the form is submitted.
     * - Validates the email and password format on the client side.
     * - If validation passes, sends a POST request to the backend to register the user.
     */
    const handleSubmit = async (event: { preventDefault: () => void }) => {
        event.preventDefault(); // Prevent page reload on form submission

        // Check for empty fields
        if (!email || !password || !name) {
            alert("Please fill in all fields");
            return;
        }

        try {
            // Email syntax validation:
            // -> Split at '@' and check if a valid top-level domain (TLD) is used
            const domain = email.split("@")[1];
            const tld = domain?.split(".").pop();

            if (!tld || !validTLDs.includes(tld.toLowerCase()) || !email.includes("@")) {
                alert("Please enter a valid email address!");
                return;
            }

            /**
             * Password strength validation:
             * - Minimum 8 characters
             * - Includes uppercase and lowercase letters
             * - Includes a number
             * - Includes a special character
             */
            function isStrongPassword(password: string): boolean {
                const minLength = password.length >= 8;
                const hasUpperCase = /[A-Z]/.test(password);
                const hasLowerCase = /[a-z]/.test(password);
                const hasNumber = /[0-9]/.test(password);
                const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

                return minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;
            }

            if (!isStrongPassword(password)) {
                alert(
                    "Password is too weak! It must have at least 8 characters, including one uppercase letter, one lowercase letter, one number, and one special character."
                );
                return;
            }
        } catch (err) {
            console.error("Validation Error: " + err);
        }

        const payload = { email, password, name };

        try {
            // Send registration data to the backend
            const response = await fetch(`http://localhost:3000/api1/auth/register`, {
                method: "POST",
                credentials: "include", // Important for setting HttpOnly cookies (e.g., JWT)
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            // Handle errors returned by the backend
            if (!response.ok) {
                const data = await response.json();
                const error = data.message;
                alert("Error: " + error);
                return;
            }

            // On success:
            const data = await response.json();
            alert(`Sign up successful`);
            window.document.location.href = "Home"; // Redirect
            console.log("Server response: ", data);
        } catch (error) {
            console.error("Error at Request: ", error);
        }
    };

    return (
        <form className="container" onSubmit={handleSubmit}>
            <div className="header">
                <div className="text">Sign up</div>
                <div className="underline"></div>
            </div>
            <div className="inputs">
                <div className="input">
                    <img src={user_icon} alt="user_icon" />
                    <input
                        type="text"
                        required
                        placeholder="Name"
                        id="name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                    />
                </div>
                <div className="input">
                    <img src={email_icon} alt="email icon" />
                    <input
                        type="email"
                        required
                        placeholder="Email"
                        id="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </div>
                <div className="input">
                    <img src={padlock_icon} alt="password icon" />
                    <input
                        type="password"
                        required
                        placeholder="Password"
                        id="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                    />
                </div>
            </div>
            <div className="submit-container">
                <a href="/login">Already have an account? Click here</a>
                <button className="submit-login" type="submit">Submit</button>
            </div>
        </form>
    );
};

export default SignUpView;
