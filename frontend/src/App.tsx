import {BrowserRouter, Routes, Route} from "react-router-dom";
import AddClothes from "./pages/AddClothes.tsx";
import Contact from "./pages/Contact.tsx";
import CreateOutfit from "./pages/CreateOutfit.tsx";
import Home from "./pages/Home.tsx";
import LoginView from "./components/auth/LoginView.tsx";

import MyWardrobe from "./pages/MyWardrobe.tsx";
import NoPage from "./pages/NoPage";
import Privacy from "./pages/Privacy.tsx";
import Layout from "./components/Layout.tsx";
import Account from "./pages/Account.tsx";

// @ts-ignore
import './app.css';
import 'react';
import SignUpView from "./components/auth/SignUpView.tsx";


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



                        <Route path="/" element={<LoginView/>} />
                        <Route path="/sign-up" element={<SignUpView/>} />
                        <Route path="/account" element={<Account/>}/>

                        <Route path="frontend/src/pages/MyWardrobe.tsx" element={<MyWardrobe/>}/>
                        <Route path="frontend/src/pages/Privacy.tsx" element={<Privacy/>}/>
                        <Route path="*" element={<NoPage/>}/> {/*use for undefined sites = 404*/}
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}

