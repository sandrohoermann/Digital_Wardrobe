import './navbar.css';
import {Link} from 'react-router-dom';
import {FaUser, FaHeart, FaSearch} from 'react-icons/fa';
//import SignUpView from "../SignUpView/SignUpView.tsx";
import {useState} from "react";


const Navbar = () => {
    const [isDropdownOpen, setDropdownOpen] = useState(false);

    return (
        <header className="navbar">
            <Link to="/Home" className="Logo">
                Digital Wardrobe
            </Link>

            <nav className="nav-links">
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
                {/*<Link to="frontend/src/pages/CreateOutfit.tsx" className="nav-link">Create Outfit</Link>*/}
                <Link to="/MyWardrobe" className="nav-link">My Wardrobe</Link>

                <div className="icon-links">
                    <Link to="../SignUpView/SignUpView.tsx"><FaUser className="icon"/></Link>
                    <Link to="/frontend/src/pages/Register.tsx"><FaUser className="icon"/></Link>
                    <Link to="/search"><FaSearch className="icon"/></Link>
                    <Link to="/favorites"><FaHeart className="icon"/></Link>
                </div>
            </nav>
        </header>
    );
};
export default Navbar;