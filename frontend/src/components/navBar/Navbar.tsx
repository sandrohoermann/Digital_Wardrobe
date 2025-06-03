import './navbar.css';
import {Link} from 'react-router-dom';
import {FaUser, FaHeart, FaSearch} from 'react-icons/fa';
//import LoginSignup from "../LoginSignup/LoginSignup.tsx";



const Navbar = () => { //sicher, dass JSX
    return (
        <header className="navbar">
            <Link to="frontend/src/pages/Home.tsx" className="Logo">
                Digital Wardrobe
            </Link>

            <nav className="nav-links">
                <Link to="frontend/src/pages/CreateOutfit.tsx" className="nav-link">Create Outfit</Link>
                <Link to="frontend/src/pages/MyWardrobe.tsx" className="nav-link">My Wardrobe</Link>
                   <Link to="frontend/src/pages/AddClothes.tsx" className="nav-link">Add Clothes</Link>

                <div className="icon-links">
                    <Link to="../LoginSignup/LoginSignup.tsx"><FaUser className="icon"/></Link>
                    <Link to="/search"><FaSearch className="icon"/></Link>
                    <Link to="/favorites"><FaHeart className="icon"/></Link>
                </div>
            </nav>
        </header>
    );
};
export default Navbar;