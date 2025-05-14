import {Outlet} from "react-router-dom";
import Navbar from "./navBar/Navbar.tsx";
import HeaderLogo from "./headerLogo/HeaderLogo.tsx";
import Footer from "./footer/Footer.tsx";

const Layout = () => {
    return (
        <>
            <Navbar/>
            <HeaderLogo/>
            <main className="p-4">
                <Outlet/>
            </main>
            <Footer/>
        </>
    );
};

export default Layout;
