import {createRoot} from 'react-dom/client';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import AddItem from "./pages/AddItem";
import Test from "./pages/Test.tsx";
import NoPage from "./pages/NoPage";
import Navbar from "./components/navbar.tsx";

export default function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Navbar/>}>
                        <Route index element={<Home/>}/>
                        <Route path="AddItem" element={<AddItem/>}/>
                        <Route path="Test" element={<Test/>}/>
                        <Route path="*" element={<NoPage/>}/> //use for undefined sites = 404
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