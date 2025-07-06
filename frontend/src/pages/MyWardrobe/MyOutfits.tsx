import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./MyOutfits.css";
import OutfitSlider from "../../components/OutfitSlider/OutfitSlider.tsx";
import BlackLine from "../../components/BlackLine/BlackLine.tsx";
import { IOutfit} from "../../interfaces/OutfitInterface.tsx";
import { IClothingItem } from "../../interfaces/ClothingItemInterface.tsx";
import { IOutfitCategory } from "../../interfaces/OutfitCategoryInterface.tsx";
import { getOutfits } from "../../api/OutfitApi.tsx";
import { getOutfitCategories } from "../../api/OutfitCategoryApi.tsx";

const BASE_URL = 'http://localhost:3000';
interface IDisplayOutfit {
  id: string;
  name: string;
  category: string;
  clothingItems: IClothingItem[];
}

const MyOutfits: React.FC = () => {
  const [outfits, setOutfits] = useState<IOutfit[]>([]);
  const [outfitCategories, setOutfitCategories] = useState<
    Record<string, IOutfitCategory>
  >({});
  const [displayOutfits, setDisplayOutfits] = useState<IDisplayOutfit[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        // Fetch outfits
        const outfitsResponse = await getOutfits();
        setOutfits(outfitsResponse);

        // Fetch outfit categories
        const categoriesResponse = await getOutfitCategories();
        
        setOutfitCategories(categoriesResponse);

      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchAllData();
  }, []);

  // Combine all data when everything is loaded
  useEffect(() => {
    if (
      outfits.length > 0) {
       const transformed = outfits.map((outfit) => {
        const clothingItems = Object.values(outfit)
                .filter(val => Array.isArray(val))
                .flat()
                .map(item => ({
                    ...item,
                    imagePath: item.imagePath ? `${BASE_URL}/${item.imagePath}` : null
                })) as IClothingItem[];

        return {
          id: outfit._id,
          name: outfit.name,
          category: outfit.outfitCategory.name,
          clothingItems,
        };
      });

      setDisplayOutfits(transformed);
    }
  }, [outfits]);

  const availableCategories = Object.values(outfitCategories);
  const filteredOutfits =
    selectedCategory === "all"
      ? displayOutfits
      : displayOutfits.filter((outfit) => outfit.category === selectedCategory);

  const renderContent = () => {
    if (outfits.length === 0) {
      return (
        <div className="no-outfits-message">
          <p> You don't have any outfits created yet</p>
          <br />
          <Link to="/CreateOutfit">
            <button className="link-to-create-outfit">Create Outfit </button>{" "}
          </Link>
        </div>
      );
    } else {
      return (
        <div className="outfit-box-content">
          {filteredOutfits.map((outfit) => (
            <div key={outfit.id} className="outfit-card">
              <h3>{outfit.name}</h3>
              <p>{outfit.category}</p>
              <OutfitSlider
                items={outfit.clothingItems}
                category={outfit.category}
                onSelectItem={() => {}}
              />
              <BlackLine />
            </div>
          ))}
        </div>
      );
    }
  };

  return (
    <div className="my-outfits-page">
      <h1>My Outfits</h1>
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
              <option key={category._id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
        <div className="">{renderContent()}</div>
        <br />
      </div>
    </div>
  );
};

export default MyOutfits;
