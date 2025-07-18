import {BrowserRouter, Route, Routes} from "react-router-dom";
import AddClothes from "./pages/AddClothes.tsx";
import Contact from "./pages/Contact/Contact.tsx";
import CreateOutfit from "./pages/CreateOutfit/CreateOutfit.tsx"
import Home from "./pages/Home/Home.tsx";
import LoginView from "./pages/LoginView.tsx";
import MyWardrobe from "./pages/MyWardrobe/MyWardrobe.tsx";
import MyOutfits from "./pages/MyWardrobe/MyOutfits.tsx";
import MyClothes from "./pages/MyWardrobe/MyClothes.tsx";
import NoPage from "./pages/NoPage.tsx";
import Privacy from "./pages/Privacy.tsx";
import Layout from "./components/Layout.tsx";
import Account from "./pages/Account.tsx";
import {WebSocketClient} from "./websocket/WebSocketClient.tsx";
import SignUpView from "./pages/SignUpView.tsx";
import CreateOutfitCategory from "./pages/CreateOutfitCategory.tsx"
import './App.css';
import React from "react";

/**
 * App.tsx
 *
 * Main application entry point.
 * - Sets up routing using React Router
 * - Wraps routes in a shared layout and WebSocket context
 * - Defines all page routes for the Digital Wardrobe app
 */
export default function App() {
  return (
    <BrowserRouter>
      {/* Wrap all routes in a WebSocket provider */}
      <WebSocketClient>
        <Routes>
          {/* Shared layout for all main pages */}
          <Route path="/" element={<Layout/>}>
            {/* Page routes */}
            <Route path="AddClothes/:barcode" element={<AddClothes />} />
            <Route path="Contact" element={<Contact />} />
            <Route path="CreateOutfit" element={<CreateOutfit />} />
            <Route path="Home" element={<Home />} />
            <Route path="CreateOutfitCategory" element={<CreateOutfitCategory/>}/>
            <Route path="Login" element={<LoginView />} />
            <Route path="MyWardrobe" element={<MyWardrobe />} />
            <Route path="MyOutfits" element={<MyOutfits />} />
            <Route path="MyClothes" element={<MyClothes />} />
            <Route path="Privacy" element={<Privacy />} />
            <Route path="sign-up" element={<SignUpView />} />
            <Route path="account" element={<Account/>}/>
            {/* Fallback route for unmatched paths */}
            <Route path="*" element={<NoPage />} />
          </Route>
        </Routes>
      </WebSocketClient>
    </BrowserRouter>
  );
}

