import {getClothingItems} from "../../api/ClothingItemApi.tsx";
import {deleteOutfit} from "../../api/OutfitApi.tsx";
import {useEffect, useState} from "react";
import ClothesBox from "../../components/ClothesBox/ClothesBox.tsx";
import "./MyWardrobe.css";
import {Link} from 'react-router-dom';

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






    deleteOutfit('68543f5b358de9a522185a63');

    return (
        <>
            <div>
                <h1>My Wardrobe </h1>
                <div className="formatting-left-and-right">
                    <Link to="/MyOutfits" className="Link-box-my-outfits">
                        <div className="left-box-go-to-outfit">
                            <h2>My Outfits</h2>
                        </div>
                    </Link>
                    <Link to="/MyClothes" className="Link-box-my-clothes">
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
                                <div className="my-wardrobe-content">
                                    <ClothesBox id={""} title={""} brand={""} category={""}/>
                                    {/* Hier später Inhalt */}</div>
                            </div>
                        </div>
                    </Link>
                    <div className="bottom-empty-space">
                    </div>
                </div>
            </div>
        </>
    )
};

export default MyWardrobe;