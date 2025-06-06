import './HeaderLogo.css';

const HeaderLogo = () => {
    //leave code here -- maybe we need it later!!
    {/*const location = useLocation();

    const isHomePage = location.pathname === '/';
    const isAddPage = location.pathname === '/add-clothes';
    const isMyWardrobePage = location.pathname === '/myWardrobe';


    let content = null;
    let containerClass = 'header-logo-container';*/}

    {/*if (isHomePage) {
        content = (
            <>
                <div className="header-logo-content">
                </div>
                <div className="header-logo-text">
                    <h1 className="logo-text">DW</h1>
                    <button className="create-button"> DIGITAL WARDROBE</button>
                </div>
            </>
        );
    } else if (isMyWardrobePage) {
        containerClass += ' my-wardrobe-header';
        content = (
            <div className="my-wardrobe-content">
                <h1 className="logo-text">ADD CLOTHES</h1>
                <p className="breadcrumb">
                    <span>Home</span> &gt; <span>Add Clothes</span>
                </p>
            </div>
        );
    }*/}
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