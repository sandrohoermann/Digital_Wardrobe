import "./Home.css";
import {useEffect, useState} from "react";
import ClothesBox from "../../components/ClothesBox/ClothesBox.tsx";
import { Link } from "react-router-dom";
import React from "react"
import { getClothingItems } from "../../api/ClothingItemApi.tsx";
import { getOutfits } from "../../api/OutfitApi.tsx";
import { useWardrobeLiveUpdate } from "../../custom_hooks/wardrobeLiveUpdate.tsx";
import { IClothingItem } from "../../interfaces/clothingItemInterface.tsx";
import { IOutfit } from "../../interfaces/outfitInterface.tsx";

const Home = () => {
    const [clothingItems, setClothingItems] = useState<IClothingItem[]>([]);
    const [recentOutfits, setRecentOutfits] = useState<IOutfit[]>([]);

    // Custom hook to handle live updates from the wardrobe
    useWardrobeLiveUpdate(setClothingItems);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [items, outfits] = await Promise.all([
                    getClothingItems(),
                    getOutfits()
                ]);
                setClothingItems(items);
                setRecentOutfits(outfits);
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : String(err);
                console.error("Error fetching clothing items:", errorMessage);
            }
        };
        fetchData();
    }, []);

    // randomly select 18 clothing items for display on home page
    const ITEM_DISPLAY_COUNT = 18;
    const randomClothingItems = clothingItems.sort(() => 0.5 - Math.random()).slice(0, ITEM_DISPLAY_COUNT);

    let recentOutfitsContent;

    if (recentOutfits.length > 0) {
        recentOutfitsContent = (
            // Hier kannst du deine Outfits-Komponente oder ähnliches einfügen
            // <Outfits outfits={recentOutfits} />
            <p>Placeholder for Outfit component with {recentOutfits.length} outfits</p>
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
                    {randomClothingItems.map((item, index) => (
                        <div className="outfit-box" key={index}>
                            <ClothesBox
                                title={item.title}
                                category={item.category}
                                inWardrobe={item.inWardrobe}
                                imagePath={item.imagePath}
                                fav={item.fav}
                            />
                        </div>
                    ))}
                    <div className="bottom-box-link-to-my-wardrobe">
                        <Link to="/MyClothes" className="nav-link">
                            <button className="hover-style">...see all my clothes</button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Home;
