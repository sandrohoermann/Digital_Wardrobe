import {Outlet} from "react-router-dom";
import Navbar from "./navBar/Navbar.tsx";
import HeaderLogo from "./headerLogo/HeaderLogo.tsx";
import Footer from "./footer/Footer.tsx";
import Breadcrumbs from "./Breadcrumbs/Breadcrumbs.tsx";
import React from "react"
/**
 * Layout.tsx
 *
 * Main layout component of the application.
 * - Displays the Navbar, Header, Breadcrumbs, main content, and Footer
 * - Uses <Outlet /> from React Router to inject child page components
 */
const Layout = () => {
    return (
        <>
            {/* Top navigation bar */}
            <Navbar/>
            {/* Logo section with title */}
            <HeaderLogo/>
            {/* Breadcrumb navigation based on current route */}
            <Breadcrumbs/>
            {/* Main page content from routed components */}
            <main className="p-4">
                <Outlet/>
            </main>
            {/* Footer section */}
            <Footer/>
        </>
    );
};

export default Layout;
