//import "./clothesBox.css";
//import React, { useEffect, useState } from "react";
//import { getClothingItems } from "../../api/ClothingItemApi.tsx";


interface ClothesBoxProps {
    id: string;
    title: string;
    brand: string;
    category: string;
    status?: "green" | "red"; // Beispiel Status für Anzeige
}
const clothesBox: React.FC<ClothesBoxProps> = ({ id, title, brand, category, status }) => {
    return(
        <div className="item-box">
            <div className="item-picture">
                <span className="like-label">♡ Like</span>
            </div>
            <div className="white-space"></div>
            <div className="description-box">
                <div className="left-allign-description">
                    <div className="title">Title: {title}</div>
                    <div className="brand">{brand}</div>
                    <div className="subtitle">ID: {id}</div>
                </div>
                <div className="right-allign-description">
                    <div className={`status-indicator ${status}`}></div>
                    <div className="category">{category}</div>
                </div>
            </div>
        </div>

    );
};
export default clothesBox;