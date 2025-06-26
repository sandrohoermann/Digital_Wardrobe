import "./clothesBox.css";
import React from "react";
import {ClothingItem} from "../../api/ClothingItemApi.tsx"; // Pfad ggf. anpassen

type ClothesBoxProps = ClothingItem & {
    status?: "green" | "red";
};

const ClothesBox: React.FC<ClothesBoxProps> = ({
                                                   title,
                                                   category,
                                                   imagePath,
                                                   fav,
                                                   status,
                                               }) => {
    console.log("ClothesBox received:", { title, category, status });
    return (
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
                    <div className={`status-indicator ${status}`}></div>
                    <div className="category">{category}</div>
                </div>
            </div>
        </div>

    );
};
export default ClothesBox;