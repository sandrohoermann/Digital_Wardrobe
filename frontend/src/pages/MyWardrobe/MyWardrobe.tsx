import {getClothingItems} from "../../api/ClothingItemApi.tsx";
import {useEffect, useState} from "react";
import ClothesBox from "../../components/ClothesBox/ClothesBox.tsx";
import "./MyWardrobe.css";
import {Link} from 'react-router-dom';
import {ClothingItem} from "../../api/ClothingItemApi.tsx";
import {useWardrobeLiveUpdate} from "../../custom_hooks/wardrobeLiveUpdate.tsx";


const MyWardrobe = () => {
    const [items, setItems] = useState<ClothingItem[]>([]);

    useWardrobeLiveUpdate(setItems);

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
                                <div className="my-wardrobe-content">
                                    {items.map((item) => (
                                        <ClothesBox key={item._id} {...item} status="green" />
                                    ))}
                                </div>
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