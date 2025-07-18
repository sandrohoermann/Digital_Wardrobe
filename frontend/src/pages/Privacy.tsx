import React from "react";
import "./Privacy.css";

/**
 * Privacy.tsx
 *
 * A static privacy policy page.
 * - Outlines what data is collected, how it is used, and user rights
 * - Includes a link back to the home page
 */

const Privacy = () => {
    return (
        <div className="privacy-policy">
            {/* Page heading */}
            <h1>Privacy Policy</h1>
            <p><strong>Last updated:</strong> June 25, 2025</p>

            {/* Section 1 – Collected information */}
            <h3>1. Information We Collect</h3>
            <ul>
                <li>Name and email address</li>
                <li>Uploaded clothing item images</li>
                <li>Outfit history and preferences</li>
            </ul>

            {/* Section 2 – Purpose of data usage */}
            <h3>2. How We Use Your Information</h3>
            <ul>
                <li>To personalize your wardrobe experience</li>
                <li>To save your outfits and selections</li>
                <li>To improve app functionality</li>
            </ul>

            {/* Section 3 – Data storage */}
            <h3>3. Data Storage</h3>
            <p>Your data is stored securely and never shared without consent.</p>

            {/* Section 4 – Cookies */}
            <h3>4. Cookies</h3>
            <p>We may use cookies to enhance usability. You can disable cookies in your browser settings.</p>

            {/* Section 5 – Third-party services */}
            <h3>5. Third-Party Services</h3>
            <p>We may use GDPR-compliant third-party tools (e.g., analytics, storage).</p>

            {/* Section 6 – User rights */}
            <h3>6. Your Rights</h3>
            <ul>
                <li>Access, correct, or delete your data</li>
                <li>Withdraw consent anytime</li>
            </ul>

            {/* Section 7 – Contact info */}
            <h3>7. Contact</h3>
            <p>If you have questions, contact us at <a
                href="mailto:support@yourwardrobeapp.com">support@yourwardrobeapp.com</a>.</p>

            <p>By using our app, you agree to this Privacy Policy.</p>

            {/* Back-to-home link */}
            <div>
                <a href="/">Go to Home</a>
            </div>
        </div>

    )
};

export default Privacy