import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Blogs from "./pages/AddItem";
import Contact from "./pages/Contact";
import NoPage from "./pages/NoPage";

export default function App() {
    return (
        <>
            <div>
                <a href="AddItem.tsx" >
                    aaaaaaaaaaaaaaaaaa
                </a>
            </div>

        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
    <Route index element={<Home />} />
    <Route path="blogs" element={<Blogs />} />
    <Route path="contact" element={<Contact />} />
    <Route path="*" element={<NoPage />} />              //use for undefined sites = 404
    </Route>
    </Routes>
    </BrowserRouter>
            </>
);
}

const domNode = document.getElementById('root');
if(domNode != null) {
    const root = createRoot(domNode);
    root.render(<App/>);
}