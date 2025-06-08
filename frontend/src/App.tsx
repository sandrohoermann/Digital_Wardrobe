import {BrowserRouter, Routes, Route} from "react-router-dom";
import AddClothes from "./pages/AddClothes.tsx";
import Contact from "./pages/Contact.tsx";
import CreateOutfit from "./pages/CreateOutfit.tsx";
import Home from "./pages/Home.tsx";
//import Login from "./pages/Login.tsx";
import LoginSignup from "./components/LoginSignup/LoginSignup.tsx";
import MyWardrobe from "./pages/MyWardrobe.tsx";
import NoPage from "./pages/NoPage";
import Privacy from "./pages/Privacy.tsx";
import Register from "./pages/Register.tsx";
import Layout from "./components/Layout.tsx";
import LoginSignup from "./components/LoginSignup/LoginSignup.tsx";
// @ts-ignore
import './app.css';
import 'react';


export default function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Layout/>}>
                        <Route path="frontend/src/pages/AddClothes.tsx" element={<AddClothes/>}/>
                        <Route path="frontend/src/pages/Contact.tsx" element={<Contact/>}/>
                        <Route path="frontend/src/pages/CreateOutfit.tsx" element={<CreateOutfit/>}/>
                        <Route path="frontend/src/pages/Home.tsx" element={<Home/>}/>
                        <Route path="/LoginSignup.tsx" element={<LoginSignup/>}/>
                        <Route path="frontend/src/pages/MyWardrobe.tsx" element={<MyWardrobe/>}/>
                        <Route path="LoginSignup.tsx" element={<LoginSignup/>}/>
                        <Route path="frontend/src/pages/Privacy.tsx" element={<Privacy/>}/>
                        <Route path="frontend/src/pages/Register.tsx" element={<Register/>}/>
                        <Route path="*" element={<NoPage/>}/> {/*use for undefined sites = 404*/}
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}

