import {getClothingItems} from "../api/ClothingItemApi.tsx";
import {Button,} from "@mui/material";
import React from "react";
import "./Privacy.css";


const Privacy = () => {
    return (
        <div className="privacy-policy">
            <h1>Privacy Policy</h1>
            <p><strong>Last updated:</strong> June 25, 2025</p>

            <h3>1. Information We Collect</h3>
            <ul>
                <li>Name and email address</li>
                <li>Uploaded clothing item images</li>
                <li>Outfit history and preferences</li>
            </ul>

            <h3>2. How We Use Your Information</h3>
            <ul>
                <li>To personalize your wardrobe experience</li>
                <li>To save your outfits and selections</li>
                <li>To improve app functionality</li>
            </ul>

            <h3>3. Data Storage</h3>
            <p>Your data is stored securely and never shared without consent.</p>

            <h3>4. Cookies</h3>
            <p>We may use cookies to enhance usability. You can disable cookies in your browser settings.</p>

            <h3>5. Third-Party Services</h3>
            <p>We may use GDPR-compliant third-party tools (e.g., analytics, storage).</p>

            <h3>6. Your Rights</h3>
            <ul>
                <li>Access, correct, or delete your data</li>
                <li>Withdraw consent anytime</li>
            </ul>

            <h3>7. Contact</h3>
            <p>If you have questions, contact us at <a
                href="mailto:support@yourwardrobeapp.com">support@yourwardrobeapp.com</a>.</p>

            <p>By using our app, you agree to this Privacy Policy.</p>
            <div>
                <Button
                    onClick={getClothingItems}>

                </Button>
                <a href="/">Go to Home</a>
            </div>
        </div>

    )
};

export default Privacy