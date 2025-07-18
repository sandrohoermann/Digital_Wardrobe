import { useEffect } from "react";
import { IClothingItem } from "../interfaces/ClothingItemInterface";

type SetClothingItems = React.Dispatch<React.SetStateAction<IClothingItem[]>>;

/**
 * Custom React hook that listens for "wardrobeUpdate" events
 * on the `window` object and updates the clothing items state accordingly.
 *
 * @param setClothingItems - React state setter for clothing items
 */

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