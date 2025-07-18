import './footer.css';
import { Link } from "react-router-dom";
/**
 * Footer.tsx
 *
 * A footer component for the Digital Wardrobe app.
 * - Displays company info, navigation links, and contact/help links
 * - Appears at the bottom of every page
 */

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-columns">
                {/* Left section: app name and address */}
                <div className="footer-section">
                    <h2 className="footer-title">DIGITAL WARDROBE</h2>
                    <p className="footer-address">
                        Nobelstraße 10<br />
                        Stuttgart,<br />
                        GERMANY
                    </p>
                </div>
                {/* Middle section: internal page links */}
                <div className="footer-section">
                    <h3 className="footer-heading">Links</h3>
                    <ul>
                        <li><Link to="/Home">Home</Link></li>
                        <li><Link to="/MyWardrobe">My Wardrobe</Link></li>
                        <li><Link to="/CreateOutfit">Create Outfit</Link></li>
                    </ul>
                </div>
                {/* Right section: help and policy links */}
                <div className="footer-section">
                    <h3 className="footer-heading">Help</h3>
                    <ul>
                        <li><Link to="/Contact">Contact</Link></li>
                        <li><Link to="/Privacy">Privacy Policies</Link></li>
                    </ul>
                </div>
            </div>
            {/* Bottom bar: copyright */}
            <div className="footer-bottom">
                <p>2025 DIGITAL WARDROBE. All rights reserved</p>
            </div>
        </footer>
    );
};

export default Footer;