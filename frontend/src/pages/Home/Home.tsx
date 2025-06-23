
import "./Home.css";
import {useEffect, useState} from "react";
import ClothesBox from "../components/clothesBox/ClothesBox.tsx";
import OutfitBox from "../components/OutfitBox/OutfitBox.tsx";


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
                    <h1>My Wardrobe</h1>
                </div>
                <div className="my-wardrobe-content">
                    <ClothesBox/><ClothesBox/><ClothesBox/>
                    {/* Hier später Inhalt */}</div>
            </div>
        </>
    );
};

export default Home;
