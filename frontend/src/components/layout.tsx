import { Outlet } from "react-router-dom";
import Navbar from "./navbar.tsx";
import HeaderLogo from "./headerLogo/HeaderLogo.tsx";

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
