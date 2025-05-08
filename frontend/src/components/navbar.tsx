import {JSX} from 'react';
import {Link} from 'react-router-dom';
import { FaUser, FaHeart, FaSearch } from 'react-icons/fa';

const Navbar: () => JSX.Element = () => {
    return (
        <header className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
            <Link to="/" className="text-2xl font-bold">
                Digital Wardrobe
            </Link>

            <nav className="flex items-center gap-6 text-sm font-medium">
                <Link to="/create" className="hover:text-gray-700">Create Outfit</Link>
                <Link to="/wardrobe" className="hover:text-gray-700">My Wardrobe</Link>
                <Link to="/add" className="hover:text-gray-700">Add Clothes</Link>

                <div className="flex items-center gap-4 ml-4 text-lg">
                    <Link to="/profile"><FaUser className="cursor-pointer"/></Link>
                    <Link to="/search"><FaSearch className="cursor-pointer"/></Link>
                    <Link to="/favorites"><FaHeart className="cursor-pointer"/></Link>
                </div>
            </nav>
        </header>
    );
};
export default Navbar;