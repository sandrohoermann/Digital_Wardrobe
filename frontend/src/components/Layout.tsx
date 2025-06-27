import {Outlet} from "react-router-dom";
import Navbar from "./navBar/Navbar.tsx";
import HeaderLogo from "./headerLogo/HeaderLogo.tsx";
import Footer from "./footer/Footer.tsx";
import Breadcrumbs from "./Breadcrumbs/Breadcrumbs.tsx";
import React from "react"
const Layout = () => {
    return (
        <>
            <Navbar/>
            <HeaderLogo/>
            <Breadcrumbs/>
            <main className="p-4">
                <Outlet/>
            </main>
            <Footer/>
        </>
    );
};

export default Layout;
