import {getItemById, ClothingItem} from "../../api/ClothingItemApi.tsx";
import {useState, useEffect} from "react";

interface Props {
    itemId: string;
}

const clothingItemData = ({itemId}: Props) => {

    const [item, setItem] = useState<ClothingItem | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect (() => {
        const fetchData = async () => {
            try {
                const data = await getItemById(itemId);
                setItem(data);
            } catch (err) {
                setError((err as Error).message);
            }
        };
        fetchData();
    }, [itemId])

    return (
        <div className="item-details">
            <h2>{item.title}</h2>
            <img src={`http://localhost:3000/${item.imagePath}`} alt={item.title} />
            <p>Kategorie: {item.category}</p>
            <p>Größe: {item.size}</p>
            <p>Farbe: {item.color}</p>
            <p>Lieblingsstück: {item.fav ? "Ja" : "Nein"}</p>
        </div>
    );
};

export default clothingItemData;