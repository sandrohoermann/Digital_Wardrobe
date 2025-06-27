
import "./Home.css";
import {useEffect, useState} from "react";
import ClothesBox from "../../components/ClothesBox/ClothesBox.tsx";
import { Link } from "react-router-dom";
import React from "react"



//needs to be wre written with if and else
const Home = () => {
    //Todo: create outfit box and link recent worn outfits here
    const [recentOutfits, setRecentOutfits] = useState<never[]>([]); // store recent outfits

     useEffect(() => {
    // Later, fetch recent outfits from backend here
    // Example:
    // fetch('/api/outfits/recent')
    //   .then(res => res.json())
    //   .then(data => setRecentOutfits(data));

    // keep it empty or use test data
    setRecentOutfits([]);
  }, []);

    let recentOutfitsContent;

    if (recentOutfits.length > 0) {
        recentOutfitsContent = (
            // Hier kannst du deine Outfits-Komponente oder ähnliches einfügen
            // <Outfits outfits={recentOutfits} />
            <p>Placeholder für Outfits-Komponente mit {recentOutfits.length} Outfits</p>
        );
    } else {
        recentOutfitsContent = (
            <div className="recent-worn-not-created-yet">
                <p>No created outfits yet.</p>
            </div>
        );
    }

    return (
        <>
            <div className="recent-worn-outfits">
                <div className="recent-worn-headline">
                    <h1>Recent worn outfits</h1>
                </div>
                <div className="recent-worn-outfit-components">{recentOutfitsContent}</div>
            </div>

            <div className="my-wardrobe">
                <div className="my-wardrobe-headline">
                    <h1>My Clothes</h1>
                </div>
                <div className="my-wardrobe-content">
                    <div className="outfit-box"><ClothesBox/></div>
                    <div className="outfit-box"><ClothesBox/></div>
                    <div className="outfit-box"><ClothesBox/></div>
                    <div className="outfit-box"><ClothesBox/></div>

                    {/* Hier später Inhalt */}</div>
                <div className="bottom-box-link-to-my-wardrobe">
                    <Link to="/MyClothes" className="nav-link"><button className="hover-style">My Clothes</button> </Link>
                </div>
            </div>
        </>
    );
};

export default Home;
