import React, {useEffect, useState} from "react";
import {Link} from 'react-router-dom';
import "./MyOutfits.css";
import OutfitSlider from "../../components/OutfitSlider/OutfitSlider.tsx";
import BlackLine from "../../components/BlackLine/BlackLine.tsx";

//adjust Outfit
type Outfit = {
    id: string;
    title: string;
    category: string;
    clothingItems: {
        id: string;
        title: string;
        category: string;
        imageUrl?: string;
        status?: "in" | "out";
    }[];
};


const MyOutfits: React.FC = () => {
    const [outfits, setOutfits] = useState<Outfit[]>([]); //load Api data later
    const [selectedCategory, setSelectedCategory] = useState<string>("all"); //get outfit category's from database


    //Test Data -remove when endpoints implemented
    useEffect(() => {
        // Simulate loaded data
        const dummyOutfits: Outfit[] = [
            {
                id: "1",
                title: "Summer Vibes",
                category: "Casual",
                clothingItems: [
                    {id: "c1", title: "T-Shirt", category: "top", status: "in", imageUrl: "/images/tshirt.png"},
                    {id: "c2", title: "Shorts", category: "bottom", status: "out", imageUrl: "/images/shorts.png"},
                    {id: "c3", title: "Sneakers", category: "shoes", status: "in", imageUrl: "/images/shoes.png"},
                    {id: "c3", title: "Sneakers", category: "shoes", status: "in", imageUrl: "/images/shoes.png"},
                    {id: "c3", title: "Sneakers", category: "shoes", status: "in", imageUrl: "/images/shoes.png"}
                ]
            },
            {
                id: "2",
                title: "Winter Warmth",
                category: "Winter",
                clothingItems: [
                    {id: "c4", title: "Coat", category: "top", status: "out", imageUrl: "/images/top.png"},
                    {id: "c5", title: "Jeans", category: "bottom", status: "out", imageUrl: "/images/bottom.png"},
                    {id: "c6", title: "Boots", category: "shoes", status: "out", imageUrl: "/images/shoes.png"}
                ]
            }
        ];
        setOutfits(dummyOutfits);
    }, []);

    const availableCategories = Array.from(new Set(outfits.map(o => o.category)));
    const filteredOutfits = selectedCategory === "all"
        ? outfits
        : outfits.filter(o => o.category === selectedCategory);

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
                <div className="outfit-box-content">
                    {filteredOutfits.map((outfit) => (
                        <div key={outfit.id} className="outfit-card">
                            <h3>{outfit.title}</h3>
                            <p>{outfit.category}</p>
                            <OutfitSlider items={outfit.clothingItems} category={outfit.category} onSelectItem={() => {
                            }}/>
                            <BlackLine/>
                        </div>
                    ))}
                </div>
            );
        }
    };


    return (
        <div className="my-outfits-page">
            <h1>My outfits</h1>
            <div className="outline-box-my-outfits">
                <div className="filter-outfits-by-category">
                    <label htmlFor="category-filter"></label>
                    <select
                        id="category-filter"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="all">All outfit categories</option>
                        {availableCategories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="">
            {renderContent()}
                </div>
                <br/>
            </div>
        </div>
    );

};

export default MyOutfits;
