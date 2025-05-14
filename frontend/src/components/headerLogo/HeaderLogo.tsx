import React from 'react';
import { useLocation } from 'react-router-dom'; // <-- das ist react-router-dom
import './HeaderLogo.css';

const HeaderLogo = () => {
    const location = useLocation();

    //
    const isAddPage = location.pathname === '/add-clothes';

    return (
        <div className="header-logo-container">
            {/*<image from= 'frontend/public/header-bg.jpg'></image>*/}
            <div className="header-logo-content">
            </div>
            <div className= "header-logo-text">
                <h1 className="logo-text">DW</h1>
                {isAddPage ? null : <button className="create-button">DIGITAL WARDROBE</button>}
            </div>
        </div>
    );
};

export default HeaderLogo;