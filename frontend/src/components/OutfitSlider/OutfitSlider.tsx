import React, {useState} from "react";
import ClothesBox from "../ClothesBox/ClothesBox.tsx";
import DeleteEditButton from "../DeleteEditButton/DeleteEditButton.tsx";
import MyOutfits from "../../pages/MyWardrobe/MyOutfits.tsx";
import { IClothingItem } from "../../interfaces/clothingItemInterface.tsx";


type ClothesSliderProps = {
    items: IClothingItem[];
    category: string;
    onSelectItem: (category: string, itemId: string) => void;
    selectedItemIds?: string[];
};

const OutfitSlider: React.FC<ClothesSliderProps> = ({items,}) => {
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 4;

    const maxPage = Math.ceil(items.length / itemsPerPage) - 1;


    const handleNext = () => {
        if (currentPage < maxPage) {
            setCurrentPage(currentPage + 1);
        }
    };

    const handlePrev = () => {
        if (currentPage > 0) {
            setCurrentPage(currentPage - 1);
        }
    };

    const currentItems = items.slice(
        currentPage * itemsPerPage,
        (currentPage + 1) * itemsPerPage
    );

    return (
        <div className="delete-edit-dropdown">
            <DeleteEditButton onEdit={() => alert(`Edit Outfit: ${MyOutfits}`)}
                              onDelete={() => alert(`Delete Outfit: ${MyOutfits}`)}/>

        <div className="slider-wrapper">

            <button onClick={handlePrev} disabled={currentPage === 0}>←</button>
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
                    <button onClick={handleNext} disabled={currentPage === maxPage}>→
            </button>
        </div>
        </div>
    );
};

export default OutfitSlider;