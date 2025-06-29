import React, {useState} from "react";
import ClothesBox from "../ClothesBox/ClothesBox.tsx";
import "./ClothesSlider.css"
import {ClothingItem} from "../../api/ClothingItemApi.tsx"
import { ClothingCategory } from "../../../../backend/src/constants/clothingCategories.ts";



type ClothesSliderProps = {
    items: ClothingItem[];
    category: ClothingCategory;
    onSelectItem: (category: ClothingCategory, itemId: string) => void;
    selectedItemIds?: string[];
};

const ClothesSlider: React.FC<ClothesSliderProps> = ({items, category, onSelectItem, selectedItemIds = [],}) => {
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
        <div className="slider-wrapper">
            <button onClick={handlePrev} disabled={currentPage === 0}>←</button>
            <div className="slider-content">
                {currentItems.map((item) => {
                    const isSelected = selectedItemIds.includes(item._id);
                    return (
                        <div className={`slider-item ${selectedItemIds.includes(item._id) ? "selected" : ""}`} key={item._id}
                             onClick={() => onSelectItem(category, item._id)}>
                            <ClothesBox
                                title={item.title}
                                category={item.category}
                                inWardrobe={item.inWardrobe}
                                fav={item.fav}
                                imagePath={item.imagePath} 
                                                      />

                               
                        
                            {isSelected && <div className="overlay"></div>}
                        </div>
                    );
                })};
            </div>
            <button onClick={handleNext} disabled={currentPage === maxPage}>→</button>
        </div>
    );
};

export default ClothesSlider;