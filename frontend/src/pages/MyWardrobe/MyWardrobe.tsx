import {getClothingItems} from "../../Index.tsx";
import {useEffect, useState} from "react";
import ClothesBox from "../../components/clothesBox/ClothesBox.tsx";
import "./MyWardrobe.css";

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
            try {
                getClothingItems()
                    .then((fetchedItems) => {
                        setItems(fetchedItems);
                    })
            } catch (err) {
                console.error(err);
            }
        }

        loadItems();
    }, []);


    return (

        <>
            <div>
                <h1>My Wardrobe </h1>
                <div className="left-box-go-to-outfit">
                    <h2>My Outfits</h2>
                </div>
                <div className="right-box-go-to-my-clothes">
                    <h2>My Clothes</h2>
                    <div>
                        <ul>
                            {items.map((item) => (
                                <li key={item._id}>
                                    <strong>{item.title}</strong> — {item.category} — {item.size} — {item.color}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="my-wardrobe">
                <div className="my-wardrobe-headline">
                </div>

                <div className="my-wardrobe-content">
                    <ClothesBox id={""} title={""} brand={""} category={""}/>
                    {/* Hier später Inhalt */}</div>
            </div>
        </>
    )
};

export default MyWardrobe;