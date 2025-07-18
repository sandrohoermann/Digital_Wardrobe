import './HeaderLogo.css';
/**
 * HeaderLogo.tsx
 *
 * A header logo component for the Digital Wardrobe app.
 * - Displays the logo initials and a styled title button
 * - shows a background image
 */
const HeaderLogo = () => {
    return (
        <div className="header-logo-container">
            {/* Background image */}
            <image from= '../assets/header-bg.jpg'></image>
            <div className="header-logo-content">
            </div>
            {/* Empty content area for future use or spacing */}
            <div className= "header-logo-text">
                <h1 className="logo-text">DW</h1>
                 <button className="create-button">DIGITAL WARDROBE</button>
            </div>
        </div>
    );
};


export default HeaderLogo;