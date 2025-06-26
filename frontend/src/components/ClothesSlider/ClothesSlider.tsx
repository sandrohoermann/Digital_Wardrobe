import React, {useState} from "react";
import ClothesBox from "../ClothesBox/ClothesBox.tsx";
import "./ClothesSlider.css"

type ClothesItem = {
    id: string;
    title: string;
    category: string;
    status?: "green" | "red";

};

type ClothesSliderProps = {
    items: ClothesItem[];
    category: string;
    onSelectItem: (category: string, itemId: string) => void;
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
                    const isSelected = selectedItemIds.includes(item.id);
                    return (
                        <div className={`slider-item ${selectedItemIds.includes(item.id) ? "selected" : ""}`} key={item.id}
                             onClick={() => onSelectItem(category, item.id)}>
                            <ClothesBox
                                title={item.title}
                                category={item.category}
                                status={item.status} _id={""} imagePath={""} inWardrobe={false} numWear={0} size={""}
                                color={""} fav={false}                            />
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