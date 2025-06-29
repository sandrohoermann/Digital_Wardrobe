import "./OutfitBox.css"
import React from "react";

type OutfitPreviewProps = {
    images: string[];
    outfitName: string;
};
const OutfitBox: React.FC<OutfitPreviewProps> = ({ images, outfitName }) => {
    const limitedImages = images.slice(0, 4);
    //get right Endpoint
    const BASE_URL = "http://localhost:3000";
    {limitedImages.map((imgPath, index) => (
        <img key={index} src={`${BASE_URL}${imgPath}`} alt={`Item ${index + 1}`} />
    ))}
    return (
        <div className="outfit-preview">
            <div className="image-grid">
                {limitedImages.map((imgPath, index) => (
                    <img
                        key={index}
                        src={`${BASE_URL}${imgPath}`}
                        alt={`Item ${index + 1}`}
                    />
                ))}
            </div>
            <div className="outfit-name">{outfitName}</div>
        </div>
    );
};
export default OutfitBox;