import {IClothingItem} from "../../interfaces/ClothingItemInterface";
import "./clothesBox.css";
import React from "react";

/**
 * ClothesBox.tsx
 *
 * A visual component to display a single clothing item.
 * - Shows image, title, category, wardrobe status, and favorite label
 * - Uses styles to indicate if the item is in the wardrobe
 */

// Define only the necessary properties from IClothingItem
type ClothesBoxProps = Pick<IClothingItem, "title" | "category" | "inWardrobe" | "imagePath" | "fav">; 

const ClothesBox: React.FC<ClothesBoxProps> = ({  title, category, inWardrobe, imagePath, fav }) => {
    return(
        <div className="item-box-clothing">
            {/* Item image with favorite indicator */}
            <div className="item-picture">
                <img src={imagePath} alt={title} className="item-image"/>
                <span className="like-label">{fav ? "♥ Favorit" : "♡ Like"}</span>
            </div>
            {/* Spacer below image */}
            <div className="white-space"></div>
            {/* Description section */}
            <div className="description-box">
                {/* Title on the left side */}
                <div className="left-allign-description">
                    <div className="title">Title: {title}</div>
                </div>
                {/* Wardrobe status and category on the right side */}
                <div className="right-allign-description">
                    <div className={`status-indicator ${inWardrobe ? "in" : "out"}`}></div>
                    <div className="category">{category}</div>
                </div>
            </div>
        </div>

    );
};
export default ClothesBox;