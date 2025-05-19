import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import NoPage from "./pages/NoPage";
import Home from "./pages/Home.tsx"
import React from 'react';
import Layout from "./components/Layout.tsx";

export default function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout/>}>

                        <Route path="frontend/src/pages/Home.tsx" element={<Home />}/>
                        <Route path="*" element={<NoPage/>}/> {/*use for undefined sites = 404*/}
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