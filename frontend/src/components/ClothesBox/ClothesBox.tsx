import { IClothingItem } from "../../interfaces/clothingItemInterface";
import "./clothesBox.css";
import React from "react";



type ClothesBoxProps = Pick<IClothingItem, "title" | "category" | "inWardrobe" | "imagePath" | "fav">; 

const ClothesBox: React.FC<ClothesBoxProps> = ({  title, category, inWardrobe, imagePath, fav }) => {
    return(
        <div className="item-box-clothing">
            <div className="item-picture">
                <img src={imagePath} alt={title} className="item-image"/>
                <span className="like-label">{fav ? "♥ Favorit" : "♡ Like"}</span>
            </div>
            <div className="white-space"></div>
            <div className="description-box">
                <div className="left-allign-description">
                    <div className="title">Title: {title}</div>
                </div>
                <div className="right-allign-description">
                    <div className={`status-indicator ${inWardrobe ? "in" : "out"}`}></div>
                    <div className="category">{category}</div>
                </div>
            </div>
        </div>

    );
};
export default ClothesBox;