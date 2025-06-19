import "./CreateOutfit.css"
import TextBox from "../../components/TextBox/TextBox.tsx";
import ClothesSlider from "../../components/ClothesSlider/ClothesSlider.tsx";
import BlackLine from "../../components/BlackLine/BlackLine.tsx";
import ComboxField from "../../components/ComboxField/ComboxField.tsx";
//import {clothingCategories} from "../../../../backend/src/constants/clothingCategories.ts";
import {useState} from "react";


const CreateOutfit = () => {
    const [category, setCategory] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("")
    const mockData = [
        {id: "1", title: "Shirt 1", category: "top", status: "green"},
        {id: "2", title: "Shirt 2", category: "top", status: "red"},
        {id: "3", title: "Shirt 3", category: "top", status: "green"},
        {id: "4", title: "Shirt 4", category: "top", status: "green"},
        {id: "5", title: "Shirt 5", category: "top", status: "green"},
        {id: "6", title: "Shirt 6", category: "top", status: "green"},
    ];
    const categoryOptions = [
        "summer",
        "business",
        "casual",
        "sport / active wear",
        "winter",
        "evening / night out",
        "formal",
        "beach / vacation",
        "outdoor"]

    return (
        <div>
            <div className="create-outfit-description">
                <h1>Create Outfit</h1>
                <h2>Click on the items to select</h2>
            </div>
            <div className="outline-box-create-outfit">
                <div className="add-title">
                    <p>Title of your outfit</p>
                    <TextBox value={title} onChange={setTitle} placeholder={"Your title"}/>
                    <p>Outfit description</p>
                    <TextBox value={description} onChange={setDescription} placeholder={"Your outfit description"}/>
                    <BlackLine/>
                </div>
                <div className="outfit-category-create-outfit">
                    <p>Outfit category</p>
                    <ComboxField
                        value={category}
                        onChange={setCategory}
                        options={categoryOptions}
                        placeholder="Select category"/>

                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <p>select tops</p>
                    <ClothesSlider items={mockData}/>
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <p>select bottoms</p>
                    <ClothesSlider items={mockData}/>
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <p>select one piece</p>
                    <ClothesSlider items={mockData}/>
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <p>select shoes</p>
                    <ClothesSlider items={mockData}/>
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <p>select head wear</p>
                    <ClothesSlider items={mockData}/>
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <p>select tights</p>
                    <ClothesSlider items={mockData}/>
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <p>select accessories</p>
                    <ClothesSlider items={mockData}/>
                </div>
                <BlackLine/>
                <div className="submit-button">
                    <button className="submit">Submit</button>
                    {/* send to backend*/}
                </div>
            </div>
            <br/>
        </div>
    )
};

export default CreateOutfit;