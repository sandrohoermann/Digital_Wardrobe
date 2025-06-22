import { getClothingItems } from "../Index.tsx";
import { getOutfits } from "../api/OutfitApi.tsx";
import {useEffect, useState} from "react";
import ClothesBox from "../components/clothesBox/ClothesBox.tsx";

interface ClothingItem {
    _id: string;
    title: string;
    pngPath: string;
    inWardrobe: boolean;
    category: string;
    numWear: number;
    size: string;
    color: string;
    fav: boolean;
}


interface Outfit {
    _id: string;
    name: string;
    fav: boolean;
    outfitCategory: string;
    [key: string]: any;
}

const MyWardrobe = () => {
    const [items, setItems] = useState<ClothingItem[]>([]);
    const [outfits, setOutfits] = useState<Outfit[]>([]);

    useEffect(() => {
        async function loadItems() {
            try{
            getClothingItems()
                .then((fetchedItems) => {
                    setItems(fetchedItems);
                })}
            catch (err) {
                console.error(err);
            }
        }
        loadItems();
    }, []);


    useEffect(() => {
        async function loadOutfits() {
            try{
                getOutfits()
                    .then((fetchedItems) => {
                        setOutfits(fetchedItems);
                    })}
            catch (err) {
                console.error(err);
            }
        }
        loadOutfits();
    }, []);


    return (

    <>
        <div>
            <h1>My Wardrobe Page</h1>
            <a href="/">Go to Home</a>
        </div>

        <div className="my-wardrobe">
            <div className="my-wardrobe-headline">
                <h1>My Wardrobe</h1>
            </div>
            <div>
                <h1>Clothing Items</h1>
                <ul>
                    {items.map((item) => (
                        <li key={item._id}>
                            <strong>{item.title}</strong> — {item.category} — {item.size} — {item.color}
                        </li>
                    ))}
                </ul>
                <ul>
                    {outfits.map((item) => (
                        <li key={item._id}>
                            <strong>{item.title}</strong> — {item.category} — {item.size} — {item.color}
                        </li>
                    ))}
                </ul>

            </div>
            <div>
                <h2>Outfits</h2>
                {outfits.length === 0 ? (
                    <p>Keine Outfits gefunden.</p>
                ) : (
                    <ul>
                        {outfits.map((outfit) => (
                            <li key={outfit._id}>
                                <strong>{outfit.name}</strong>
                                Favorit: {outfit.fav ? "Ja" : "Nein"}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
            <div className="my-wardrobe-content">
                <ClothesBox id={""} title={""} brand={""} category={""}/>
                {/* Hier später Inhalt */}</div>
        </div>
    </>
    )
};

export default MyWardrobe;