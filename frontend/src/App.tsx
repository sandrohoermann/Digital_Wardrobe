import {BrowserRouter, Routes, Route} from "react-router-dom";
import AddClothes from "./pages/AddClothes.tsx";
import Contact from "./pages/Contact.tsx";
import CreateOutfit from "./pages/CreateOutfit/CreateOutfit.tsx";
import Home from "./pages/Home/Home.tsx";
import LoginView from "./components/auth/LoginView.tsx";
import MyWardrobe from "./pages/MyWardrobe/MyWardrobe.tsx";
import MyOutfits from "./pages/MyWardrobe/MyOutfits.tsx";
import MyClothes from "./pages/MyWardrobe/MyClothes.tsx"
import NoPage from "./pages/NoPage";
import Privacy from "./pages/Privacy.tsx";
import Layout from "./components/Layout.tsx";
import Account from "./pages/Account.tsx";
import CreateOutfitCategory from "./pages/CreateOutfitCategory.tsx"
import './app.css';
import SignUpView from "./components/auth/SignUpView.tsx";



export default function App() {
    return (
        <>
            <BrowserRouter>
                <Routes>
                        <Route path="/" element={<Layout/>}>
                        <Route path="AddClothes" element={<AddClothes/>}/>
                        <Route path="Contact" element={<Contact/>}/>
                        <Route path="CreateOutfit" element={<CreateOutfit/>}/>
                        <Route path="Home" element={<Home/>}/>
                        <Route path="CreateOutfitCategory" element={<CreateOutfitCategory/>}/>
                        <Route path="Login" element={<LoginView/>}/>
                        <Route path="MyWardrobe" element={<MyWardrobe/>}/>
                        <Route path="MyOutfits" element={<MyOutfits/>}/>
                        <Route path="MyClothes" element={<MyClothes/>}/>
                        <Route path="Privacy" element={<Privacy/>}/>
                        <Route path="sign-up" element={<SignUpView/>}/>
                        <Route path="account" element={<Account/>}/>
                        <Route path="*" element={<NoPage/>}/> {/*use for undefined sites = 404*/}
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    );
}

