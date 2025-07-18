import React, {useState} from "react";
import ClothesBox from "../ClothesBox/ClothesBox.tsx";
import DeleteEditButton from "../DeleteEditButton/DeleteEditButton.tsx";
import MyOutfits from "../../pages/MyWardrobe/MyOutfits.tsx";
import { IClothingItem } from "../../interfaces/ClothingItemInterface.tsx";
/**
 * OutfitSlider.tsx
 *
 * A slider component to display clothing items within an outfit.
 * - Shows 4 items per page
 * - Includes previous/next navigation
 * - Displays a delete/edit dropdown for the entire outfit
 */

type ClothesSliderProps = {
    items: IClothingItem[];
    category: string;
    onSelectItem: (category: string, itemId: string) => void;
    selectedItemIds?: string[];
};

const OutfitSlider: React.FC<ClothesSliderProps> = ({items,}) => {
    const [currentPage, setCurrentPage] = useState(0); // Tracks current page
    const itemsPerPage = 4; // Number of items per page

    // Calculate the maximum page index
    const maxPage = Math.ceil(items.length / itemsPerPage) - 1;

    // Go to the next page
    const handleNext = () => {
        if (currentPage < maxPage) {
            setCurrentPage(currentPage + 1);
        }
    };

    // Go to the previous page
    const handlePrev = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    };

    // Get items for the current visible page
    const currentItems = items.slice(
        currentPage * itemsPerPage,
        (currentPage + 1) * itemsPerPage
    );

    return (
        <div className="delete-edit-dropdown">
            {/* Delete/Edit dropdown for the whole outfit */}
            <DeleteEditButton onEdit={() => alert(`Edit Outfit: ${MyOutfits}`)}
                              onDelete={() => alert(`Delete Outfit: ${MyOutfits}`)}/>

        <div className="slider-wrapper">
            {/* Previous page button */}
            <button onClick={handlePrev} disabled={currentPage === 0}>←</button>
            {/* Slider content */}
            <div className="slider-content">
                {currentItems.map((item) => {
                    return(
                    <div className="slider-item" key={item._id}>

                        <ClothesBox
                            title={item.title}
                            category={item.category}
                            inWardrobe={item.inWardrobe}
                            imagePath={item.imagePath}
                            fav={item.fav}
                        />
                    </div>
                );
                })}
                    </div>
                    {/* Next page button */}
                    <button onClick={handleNext} disabled={currentPage === maxPage}>→
            </button>
        </div>
        </div>
    );
};

export default OutfitSlider;