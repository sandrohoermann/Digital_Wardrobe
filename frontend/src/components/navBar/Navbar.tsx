import './navbar.css';
import {Link} from 'react-router-dom';
import {FaUser, FaHeart, FaSearch} from 'react-icons/fa';
import {useState} from "react";
/**
 * Navbar.tsx
 *
 * A responsive navigation bar for the Digital Wardrobe app.
 * - Contains links to main pages (Home, Wardrobe, Outfit features)
 * - Includes dropdown menu for Outfit-related pages
 * - Includes icon links for profile, search, and favorites
 */

const Navbar = () => {
    const [isDropdownOpen, setDropdownOpen] = useState(false); // Controls dropdown menu visibility

    return (
        <header className="navbar">
            {/* Logo/Home link */}
            <Link to="/Home" className="Logo">
                Digital Wardrobe
            </Link>

            <nav className="nav-links">
                {/* Dropdown menu for "Outfit" section */}
                <div
                    className="nav-link dropdown"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                >
                    <span className="nav-link">Outfit</span>
                    {isDropdownOpen && (
                        <div className="dropdown-menu">
                            <Link to="/MyOutfits" className="dropdown-item">My Outfits</Link>
                            <Link to="/CreateOutfit" className="dropdown-item">Create Outfit</Link>
                            <Link to="/CreateOutfitCategory" className="dropdown-item">Create Categories</Link>
                        </div>
                    )}
                </div>
                {/* Direct navigation link */}
                <Link to="/MyWardrobe" className="nav-link">My Wardrobe</Link>

                {/* Icon-based navigation */}
                <div className="icon-links">
                    <Link to="sign-up"><FaUser className="icon"/></Link>
                    <Link to="/search"><FaSearch className="icon"/></Link>
                    <Link to="/favorites"><FaHeart className="icon"/></Link>
                </div>
            </nav>
        </header>
    );
};
export default Navbar;