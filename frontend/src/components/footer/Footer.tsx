import './footer.css';
import { Link } from "react-router-dom";


const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-columns">
                <div className="footer-section">
                    <h2 className="footer-title">DIGITAL WARDROBE</h2>
                    <p className="footer-address">
                        Nobelstraße 10<br />
                        Stuttgart,<br />
                        GERMANY
                    </p>
                </div>
                <div className="footer-section">
                    <h3 className="footer-heading">Links</h3>
                    <ul>
                        <li><Link to="/Home">Home</Link></li>
                        <li><Link to="/MyWardrobe">My Wardrobe</Link></li>
                        <li><Link to="/AddClothes">Add Clothes</Link></li>
                        <li><Link to="/CreateOutfit">Create Outfit</Link></li>
                    </ul>
                </div>
                <div className="footer-section">
                    <h3 className="footer-heading">Help</h3>
                    <ul>
                        <li><Link to="/Contact">Contact</Link></li>
                        <li><Link to="/Privacy">Privacy Policies</Link></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>2025 DIGITAL WARDROBE. All rights reserved</p>
            </div>
        </footer>
    );
};

export default Footer;