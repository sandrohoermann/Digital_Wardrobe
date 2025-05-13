import {Outlet, Link} from "react-router-dom";
import Navbar from "../components/navbar.tsx";
import HeaderLogo from "../components/headerLogo/HeaderLogo.tsx";

const TestLayout = () => {
    return (
        <>
            <Navbar/>
            <HeaderLogo/>
            <nav>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/AddItem">AddItem</Link>
                    </li>
                    <li>
                        <Link to="/Test">Test</Link>
                    </li>
                </ul>
            </nav>

            <Outlet/>
        </>
    )
};

export default TestLayout;
