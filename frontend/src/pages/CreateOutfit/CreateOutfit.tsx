import "./CreateOutfit.css"
import TextBox from "../../components/TextBox/TextBox.tsx";
import ClothesSlider from "../../components/ClothesSlider/ClothesSlider.tsx";
import BlackLine from "../../components/BlackLine/BlackLine.tsx";
import ComboxField from "../../components/ComboxField/ComboxField.tsx";
import {useEffect, useState} from "react";
import {createOutfit} from "../../api/OutfitApi.tsx";
import { ClothingItem, getClothingItems } from "../../api/ClothingItemApi.tsx";
import { ClothingCategory } from "../../../../backend/src/constants/clothingCategories.ts";
import { getOutfitCategories, OutfitCategory } from "../../api/OutfitCategoryApi.tsx";
import {useWardrobeLiveUpdate} from "../../custom_hooks/wardrobeLiveUpdate.tsx";


const CreateOutfit = () => {
     const [selectedOutfitCategoryName, setSelectedOutfitCategoryName] = useState<string>("");
    const [outfitCategories, setOutfitCategories] = useState<OutfitCategory[]>([]);
    const [name, setName] = useState("");
    const [selectedItems, setSelectedItems] = useState<{ [category in ClothingCategory]?: string[] }>({});
    const [clothingItems, setClothingItems] = useState<ClothingItem[]>([]);

    // Custom hook to handle live updates from the wardrobe
    useWardrobeLiveUpdate(setClothingItems);

    useEffect(() => {
    const fetchData = async () => {
      try {
        const [items, categories] = await Promise.all([
          getClothingItems(),
          getOutfitCategories()
        ]);
        setClothingItems(items);
        setOutfitCategories(categories);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : String(err);
        console.error("Fetch error:", errorMessage);
      }
    };
    fetchData();
  }, []);

  const handleSubmit = async () => {
    if (!name) {
      alert("Please insert a title");
      return;
    }
    if (!selectedOutfitCategoryName) {
      alert("Please select category");
      return;
    }

    const selectedCategory = outfitCategories.find(c => c.name === selectedOutfitCategoryName);

    if (!selectedCategory) {
    alert("Invalid category selected");
    return;
  }

    const selectedClothes = Object.values(selectedItems).flat();
    if (selectedClothes.length === 0) {
      alert("Please select at least one clothing item");
      return;
    }

    try {
      await createOutfit({
        name,
        outfitCategory: selectedCategory._id,
        ...selectedItems,
      });
      alert("Outfit successfully created!");
      setName("");
      setSelectedOutfitCategoryName("");
      setSelectedItems({});
    } catch (err) {
      alert("Error creating Outfit: " + err);
    }
  };

  const handleSelectItem = (category: ClothingCategory, itemId: string) => {
    setSelectedItems((prev) => {
      const currentItems = prev[category] || [];
      const isSelected = currentItems.includes(itemId);

      const updatedItems = isSelected
        ? currentItems.filter((id) => id !== itemId)
        : [...currentItems, itemId];

      return { ...prev, [category]: updatedItems };
    });
  };


    //filter fetches clothes 
    const top = clothingItems.filter(item => item.category === "top");
    const bottom = clothingItems.filter(item => item.category === "bottom");
    const onePiece = clothingItems.filter(item => item.category === "onePiece");
    const shoes = clothingItems.filter(item => item.category === "shoes");
    const headwear = clothingItems.filter(item => item.category === "headwear");
    const tights = clothingItems.filter(item => item.category === "tights");
    const accessories = clothingItems.filter(item => item.category === "accessories");



    return (
        <div>
            <div className="create-outfit-description">
                <h1>Create Outfit</h1>
                <h2>Click on the items to select</h2>
            </div>
            <div className="outline-box-create-outfit">
                <div className="add-title">
                    <h3>Title of your outfit</h3>
                    <TextBox value={name} onChange={setName} placeholder={"Your title"}/>
                    <BlackLine/>
                </div>
                <div className="outfit-category-create-outfit">
                    <h3>Outfit category</h3>
                    <ComboxField
                        value={selectedOutfitCategoryName}
                        onChange={(val) => setSelectedOutfitCategoryName(val)}
                        options={outfitCategories.map(category => category.name )}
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
                        })()
                    }
                </div>
                <BlackLine/>
                <div className="submit-button">
                    <button
                        className="submit"
                        onClick={handleSubmit}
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