import { Outlet } from "react-router-dom";
import HeaderLogo from "./headerLogo/HeaderLogo.tsx";
import Navbar from "./navbar.tsx";

const Layout = () => {
    return (
        <>
            <Navbar />
            <HeaderLogo/>
            <main className="p-4">
                <Outlet />
            </main>
        </>
    );
};


export default Layout;
