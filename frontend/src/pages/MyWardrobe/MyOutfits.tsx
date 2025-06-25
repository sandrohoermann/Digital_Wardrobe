import React, {useState} from "react";
import {Link} from 'react-router-dom';
import "./MyOutfits.css";

//adjust Outfit
type Outfit = {
    id: string;
    title: string;
    category: string;
    imageUrl?: string; // still wrong because we have no direct img we have the clothes boxes in a slider
};


const MyOutfits: React.FC = () => {
    const [outfits, setOutfits] = useState<Outfit[]>([]); //load Api data later

    const renderContent = () => {
        if (outfits.length === 0) {
            return (
                <div className="no-outfits-message">
                    <p> You don't have any outfits created yet</p>
                    <br/>
                    <Link to="/CreateOutfit">
                    <button className="link-to-create-outfit">
                        Create Outfit </button> </Link>
                </div>
            );
        } else {
            return (
                <div className="outfits-grid">
                    {outfits.map((outfit) => (
                        <div key={outfit.id} className="outfit-card">
                            {outfit.imageUrl && ( //still wrong ! we don't have url in the outfit component cause we will show the pieces in the OutfitBox
                                <img src={outfit.imageUrl} alt={outfit.title} className="outfit-image"/>
                            )}
                            <h3>{outfit.title}</h3>
                            <p>{outfit.category}</p>
                        </div>
                    ))}
                </div>
            );
        }
    };

    return (
        <div className="outfit-list-wrapper">
            <h1>My outfits</h1>
            <div className="outline-box">
            {renderContent()}
            </div>
            <br/>
        </div>
    );

};

export default MyOutfits;
