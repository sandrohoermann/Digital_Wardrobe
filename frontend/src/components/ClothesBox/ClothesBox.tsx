import { IClothingItem } from "../../interfaces/ClothingItemInterface";
import "./clothesBox.css";
import React from "react";



type ClothesBoxProps = Pick<IClothingItem, "name" | "category" | "inWardrobe" | "imagePath" | "fav">; 

const ClothesBox: React.FC<ClothesBoxProps> = ({  name, category, inWardrobe, imagePath, fav }) => {
    return(
        <div className="item-box-clothing">
            <div className="item-picture">
                <img src={imagePath} alt={name} className="item-image"/>
                <span className="like-label">{fav ? "♥ Favorit" : "♡ Like"}</span>
            </div>
            <div className="white-space"></div>
            <div className="description-box">
                <div className="left-allign-description">
                    <div className="title">Name: {name}</div>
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