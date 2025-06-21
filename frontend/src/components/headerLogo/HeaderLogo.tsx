import './HeaderLogo.css';

const HeaderLogo = () => {
    return (
        <div className="header-logo-container">
            <image from= '../assets/header-bg.jpg'></image>
            <div className="header-logo-content">
            </div>
            <div className= "header-logo-text">
                <h1 className="logo-text">DW</h1>
                 <button className="create-button">DIGITAL WARDROBE</button>
            </div>
        </div>
    );
};


export default HeaderLogo;