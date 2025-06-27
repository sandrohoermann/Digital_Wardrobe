import "./CreateOutfit.css"
import TextBox from "../../components/TextBox/TextBox.tsx";
import ClothesSlider from "../../components/ClothesSlider/ClothesSlider.tsx";
import BlackLine from "../../components/BlackLine/BlackLine.tsx";
import ComboxField from "../../components/ComboxField/ComboxField.tsx";
import {outfitCategories, OutfitCategories} from "../../../../backend/src/constants/outfitCateories.ts";
import {useState} from "react";
import {createOutfit} from "../../api/OutfitApi.tsx";
//import {getClothingItems} from "../../api/ClothingItemApi.tsx";


const CreateOutfit = () => {
    const [category, setCategory] = useState<OutfitCategories | "">("");
    const [title, setTitle] = useState("");
    const [selectedItems, setSelectedItems] = useState<{ [category: string]: string[] }>({});
    const handleSelectItem = (category: string, itemId: string) => {
        setSelectedItems(prev => {
            const currentItems = prev[category] || [];
            const isSelected = currentItems.includes(itemId);

            const updatedItems = isSelected
                ? currentItems.filter(id => id !== itemId)
                : [...currentItems, itemId];

            return { ...prev, [category]: updatedItems };
        });
    };

    const mockData = [
        {id: "1", title: "Shirt 1", category: "top", status: "green"},
        {id: "2", title: "Shirt 2", category: "top", status: "red"},
        {id: "3", title: "Shirt 3", category: "top", status: "green"},
        {id: "4", title: "Shirt 4", category: "top", status: "red"},
        {id: "5", title: "Shirt 5", category: "top", status: "green"},
        {id: "6", title: "Shirt 6", category: "top", status: "green"},
        {id: "7", title: "Pants 1", category: "bottom", status: "red"},
        {id: "8", title: "Sneaker 1", category: "shoes", status: "green"},
        {id: "9", title: "Cap 1", category: "headwear", status: "green"},
    ];

    {/*const [allClothingItems, setAllClothingItems] = useState([]);
    here not mockData when implementing getAllClothingItems. Use getAllClothingItems instead */}
    const top = mockData.filter(item => item.category === "top");
    const bottom = mockData.filter(item => item.category === "bottom");
    const onePiece = mockData.filter(item => item.category === "onePiece");
    const shoes = mockData.filter(item => item.category === "shoes");
    const headwear = mockData.filter(item => item.category === "headwear");
    const tights = mockData.filter(item => item.category === "tights");
    const accessories = mockData.filter(item => item.category === "accessories");



    return (
        <div>
            <div className="create-outfit-description">
                <h1>Create Outfit</h1>
                <h2>Click on the items to select</h2>
            </div>
            <div className="outline-box-create-outfit">
                <div className="add-title">
                    <h3>Title of your outfit</h3>
                    <TextBox value={title} onChange={setTitle} placeholder={"Your title"}/>
                    <BlackLine/>
                </div>
                <div className="outfit-category-create-outfit">
                    <h3>Outfit category</h3>
                    <ComboxField
                        value={category}
                        onChange={(val) => setCategory(val as OutfitCategories)}
                        options={[...outfitCategories]}
                        placeholder="Select category"/>

                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <h3>Select top</h3>
                    {
                        (() => {
                            if (top.length > 0) {
                                return <ClothesSlider
                                        items={top}
                                        category="top"
                                        selectedItemIds={selectedItems["top"] || []}
                                        onSelectItem={handleSelectItem}
                                    />

                            } else {
                                return <p>no items online yet</p>
                            }
                        })()
                    }
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <h3>Select bottom</h3>
                    {
                        (() => {
                            if (bottom.length > 0){
                                return  <ClothesSlider
                                    items={bottom}
                                    category="bottom"
                                    selectedItemIds={selectedItems["bottom"] || []}
                                    onSelectItem={handleSelectItem}
                                />

                            } else{
                                return <p>no items online yet</p>
                            }
                        })()
                    }
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <h3>Select one piece</h3>
                    {
                        (() => {
                            if (onePiece.length > 0){
                                return  <ClothesSlider
                                    items={onePiece}
                                    category="onePiece"
                                    selectedItemIds={selectedItems["onePiece"] || []}
                                    onSelectItem={handleSelectItem}
                                />

                            } else{
                                return <p>no items online yet</p>
                            }
                        })()
                    }
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <h3>Select shoes</h3>
                    {
                        (() => {
                            if (shoes.length > 0){
                                return   <ClothesSlider
                                    items={shoes}
                                    category="shoes"
                                    selectedItemIds={selectedItems["shoes"] || []}
                                    onSelectItem={handleSelectItem}
                                />

                            } else{
                                return <p>no items online yet</p>
                            }
                        })()
                    }
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <h3>Select head wear</h3>
                    {
                        (() => {
                            if (headwear.length > 0){
                                return <ClothesSlider
                                    items={headwear}
                                    category="headwear"
                                    selectedItemIds={selectedItems["headwear"] || []}
                                    onSelectItem={handleSelectItem}
                                />

                            } else{
                                return <p>no items online yet</p>
                            }
                        })()
                    }
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <h3>Select tights</h3>
                    {
                        (() => {
                            if (tights.length > 0){
                                return  <ClothesSlider
                                    items={tights}
                                    category="tights"
                                    selectedItemIds={selectedItems["tights"] || []}
                                    onSelectItem={handleSelectItem}
                                />

                            } else{
                                return <p>no items online yet</p>
                            }
                        })()
                    }
                </div>
                <BlackLine/>
                <div className="slider-style-create-outfit">
                    <h3>Select accessories</h3>
                    {
                        (() => {
                            if (accessories.length > 0){
                                return  <ClothesSlider
                                    items={accessories}
                                    category="accessories"
                                    selectedItemIds={selectedItems["accessories"] || []}
                                    onSelectItem={handleSelectItem}
                                />

                            } else{
                                return <p>no items online yet</p>
                            }
                        })
                    }
                </div>
                <BlackLine/>
                <div className="submit-button">
                    {/*check if Submit button is correct*/}
                    <button
                        className="submit"
                        onClick={async () => {
                            if (!title) {
                                alert("Please insert a title");
                                return;
                            }
                            if (!category) {
                                alert("Please select category")
                                return;
                            }
                            const selectedClothes = Object.values(selectedItems).flat();
                            if (selectedClothes.length === 0) {
                                alert("Please select at least one clothing item");
                                return;
                            }

                            try {
                                await createOutfit({
                                    title,
                                    category,
                                    items: selectedItems,
                                });
                                alert("Outfit successfully created!");
                                setTitle("");
                                setCategory("");
                                setSelectedItems({})
                            } catch (err) {
                                alert("Error creating Outfit: " + err);
                            }
                        }}
                    >
                        Submit
                    </button>
                </div>
            </div>
            <br/>
        </div>
    )
};

export default CreateOutfit;