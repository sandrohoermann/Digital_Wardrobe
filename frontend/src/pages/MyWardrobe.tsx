// import Layout from "../components/Layout.tsx";        //do you still need that lily? (delete comment or whole line)
import { getClothingItems } from "../Index.tsx";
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

const MyWardrobe = () => {
    const [items, setItems] = useState<ClothingItem[]>([]);

    useEffect(() => {
        async function loadItems() {
            try{
            getClothingItems()
                .then((fetchedItems) => {
                    setItems(fetchedItems);
                })
                .then(data => {
                    console.log("Clothing items:", data);
                })}
            catch (err) {
                console.error(err);
            }
        }
        loadItems();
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
            </div>
            <div className="my-wardrobe-content">
                <ClothesBox id={""} title={""} brand={""} category={""}/>
                {/* Hier später Inhalt */}</div>
        </div>
    </>
    )
};

export default MyWardrobe;