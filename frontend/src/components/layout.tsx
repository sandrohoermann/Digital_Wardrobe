import { Outlet } from "react-router-dom";
import Navbar from "frontend/src/components/navbar.tsx";
import HeaderLogo from "frontend/src/components/headerLogo/headerLogo.tsx";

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
