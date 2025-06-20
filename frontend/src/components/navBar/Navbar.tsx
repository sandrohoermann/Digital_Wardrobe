import './navbar.css';
import {Link} from 'react-router-dom';
import {FaUser, FaHeart, FaSearch} from 'react-icons/fa';
import {useState} from "react";


const Navbar = () => {
    const [isDropdownOpen, setDropdownOpen] = useState(false);

    return (
        <header className="navbar">
            <Link to="frontend/src/pages/Home.tsx" className="Logo">
                Digital Wardrobe
            </Link>

            <nav className="nav-links">
                <div
                    className="nav-link dropdown"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                >
                    <span>Outfit</span>
                    {isDropdownOpen && (
                        <div className="dropdown-menu">
                            <Link to="/create/outfit1" className="dropdown-item">My Outfits</Link>
                            <Link to="/frontend/src/pages/CreateOutfit.tsx" className="dropdown-item">Create Outfit</Link>
                            <Link to="/create/outfit3" className="dropdown-item">Create Categories</Link>
                        </div>
                    )}
                </div>
                {/*<Link to="frontend/src/pages/CreateOutfit.tsx" className="nav-link">Create Outfit</Link>*/}
                <Link to="frontend/src/pages/MyWardrobe.tsx" className="nav-link">My Wardrobe</Link>
                <Link to="frontend/src/pages/AddClothes.tsx" className="nav-link">Add Clothes</Link>

                <div className="icon-links">
                    <Link to="/frontend/src/pages/Register.tsx"><FaUser className="icon"/></Link>
                    <Link to="/search"><FaSearch className="icon"/></Link>
                    <Link to="/favorites"><FaHeart className="icon"/></Link>
                </div>
            </nav>
        </header>
    );
};
export default Navbar;