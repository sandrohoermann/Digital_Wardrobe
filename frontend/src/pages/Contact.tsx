import React from "react"
import "./Contact.css"

/**
 * Contact.tsx
 *
 * A contact page for the Digital Wardrobe app.
 * - Displays contact details, business hours, and social media links
 */
const Contact: React.FC = () => {
    return (
        <div className="contact-info">
            {/* Page heading */}
            <h1> Contact Us</h1>
            <p>Have questions or just want to say hi? We'd love to hear from you!</p>

            {/* Contact details section */}
            <div className="contact-details">
                <p><strong>Email:</strong> hello@your-digital-wardrobe.com</p>
                <p><strong>Phone:</strong> +1 (437) 6667154982</p>
                <p><strong>Address:</strong><br />
                    Nobelstraße 10<br />
                    Stuttgart,<br />
                    GERMANY
                </p>
                <p><strong>Business Hours:</strong><br />
                    Monday – Friday: 9:00 AM – 6:00 PM (UTC)<br />
                    Saturday – Sunday: Closed
                </p>
            </div>

            {/* Social media links */}
            <div className="social-links">
                <h3>Follow us:</h3>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram: @MyDigitalWardrobe</a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">X: @MyDigitalWardrobe</a>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook: @MyDigitalWardrobe</a>
            </div>
        </div>
    );
};

export default Contact;