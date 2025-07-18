import "./CreateOutfitCategory.css"
import React, {useState} from "react";
import TextBox from "../components/TextBox/TextBox.tsx";
import BlackLine from "../components/BlackLine/BlackLine.tsx";
import {createOutfitCategory} from "../api/OutfitCategoryApi.tsx"

/**
 * CreateOutfitCategory.tsx
 *
 * A page for creating new outfit categories.
 * - Accepts a category name and description
 * - Submits data via API call to the backend
 * - Displays alerts on success or error
 */
const CreateOutfitCategory: React.FC = () => {

    const [OutfitCategoryTitle, setOutfitCategoryTitle] = useState("");
    const [OutfitCategoryDescription, setOutfitCategoryDescription] = useState("");

    // Handles form submission and input validation
    const handleSubmit = async () => {
        if (!OutfitCategoryTitle) {
            alert("Missing title!");
            return;
        }
        if (!OutfitCategoryDescription){
            alert("Missing description!");
            return;
        }
        try {
            await createOutfitCategory({name: OutfitCategoryTitle, description: OutfitCategoryDescription});
            alert("Outfit category successfully created!");
            setOutfitCategoryTitle("");
            setOutfitCategoryDescription("");
        } catch (err){
            alert("Error creating outfit category: " + err);
        }

    }

    return (
        <div className="create-outfit-category-page">
            <h1>Create Outfit Categories</h1>
            <div className="outline-box">
                {/* Title input */}
                <div className="outfit-category-title">
                    <p>Your outfit category</p>
                    <TextBox value={OutfitCategoryTitle} onChange={setOutfitCategoryTitle}
                             placeholder={"Insert category here..."}/>
                </div>
                <BlackLine/>
                {/* Description input */}
                <div className="outfit-category-description">
                    <p>Outfit Category Description</p>
                    <TextBox value={OutfitCategoryDescription} onChange={setOutfitCategoryDescription}
                             placeholder={"Insert Outfit description here"}/>
                </div>
                <BlackLine/>
                {/* Submit button */}
                <div className="submit-button">
                    <button className="submit" onClick={handleSubmit}>
                        Submit
                    </button>
                </div>

            </div>
        </div>
    )
}

export default CreateOutfitCategory;