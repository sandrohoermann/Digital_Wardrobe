import { useEffect } from "react";
import { IClothingItem } from "../interfaces/clothingItemInterface";

type SetClothingItems = React.Dispatch<React.SetStateAction<IClothingItem[]>>;

export function useWardrobeLiveUpdate(setClothingItems: SetClothingItems) {
    useEffect(() => {
        function handleWardrobeUpdate(event: Event) {
            const { scannerID, inWardrobe } = (event as CustomEvent).detail;
            setClothingItems(prev =>
                prev.map(item =>
                    item._id === scannerID || item.scannerId === scannerID
                        ? { ...item, inWardrobe }
                        : item
                )
            );
        }
        window.addEventListener("wardrobeUpdate", handleWardrobeUpdate);
        return () => window.removeEventListener("wardrobeUpdate", handleWardrobeUpdate);
    }, [setClothingItems]);
}