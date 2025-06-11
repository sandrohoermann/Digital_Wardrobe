import './AddClothes.css';
import ComboxField from "../components/ComboxField/ComboxField.tsx";
import TextBox from "../components/TextBox/TextBox.tsx";
import ImagePickerButton from "../components/ImagePickerButton/ImagePickerButton.tsx";
import React, {useState} from 'react';
import {clothingCategories, ClothingCategory} from "../../../backend/src/constants/clothingCategories.ts"

const AddClothes = () => {

    const [category,setCategory] = useState<ClothingCategory | "">("");
    const [size, setSize] = useState("");
    const [color, setColor] =useState("");
    const [title, setTitle] = useState("");

    const sizeOptions = ["XXS", "XS", "S", "M", "L", "Xl", "XXL", "one size"]
    const colorOptions = ["red", "blue", "black", "green", "white", "pink", "yellow", "orange", "beige", "gold", "silver", "multi color"]

    return (
        <div>
            <h1>AddClothes</h1>
            <div className="outline-box">
                <div className="box-head">
                    <div className="button-upload">
                        <ImagePickerButton/>
                    </div>
                </div>
                <div className="space-holder"></div>
                <div className="clothes-selection-buttons">
                    <div className="add-clothes-title">
                        <p>Title</p>
                        <TextBox value={title} onChange={setTitle}/>
                    </div>
                    <div className="clothing-categories">
                        <p>Clothing category</p>
                        <ComboxField
                        value={category}
                        onChange={(val) => setCategory(val as ClothingCategory)}
                        options={[...clothingCategories]}
                        placeholder="Select category"/>
                    </div>
                    <div className="add-clothes-size">
                        <p>Size</p>
                        <ComboxField
                        value={size}
                        onChange={setSize}
                        options={sizeOptions}
                        placeholder="Select size"/>
                    </div>
                    <div className="add-clothes-color">
                        <p>Color</p>
                        <ComboxField
                        value={color}
                        onChange={setColor}
                        options={colorOptions}
                        placeholder="Select color"/>
                    </div>
                    <div className="submit-button">
                        <button className="submit">Submit</button>
                        {/* send to backend*/}
                    </div>
                </div>

            </div>
            <br/>
        </div>
    )
};

export default AddClothes;