import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import NoPage from "./pages/NoPage";
import Navbar from "./components/navbar.tsx";
import React from 'react';
import HeaderLogo from "./components/headerLogo/HeaderLogo.tsx";
import Layout from "./components/layout.tsx";
import layout from "./components/layout.tsx";
export default function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout/>}>
                        <Route path="*" element={<NoPage/>}/> //use for undefined sites = 404
                    </Route>
                    <Route path="/" element={<HeaderLogo/>}>
                        <Route path="*" element={<NoPage/>}/>
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}

const domNode = document.getElementById('root');
if (domNode != null) {
    const root = createRoot(domNode);
    root.render(<App/>);
}