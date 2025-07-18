import React, {useEffect, useState} from "react";
import {Link} from "react-router-dom";
import "./MyOutfits.css";
import OutfitSlider from "../../components/OutfitSlider/OutfitSlider.tsx";
import BlackLine from "../../components/BlackLine/BlackLine.tsx";
import {IOutfit} from "../../interfaces/OutfitInterface.tsx";
import {IClothingItem} from "../../interfaces/ClothingItemInterface.tsx";
import {IOutfitCategory} from "../../interfaces/OutfitCategoryInterface.tsx";
import {getOutfits} from "../../api/OutfitApi.tsx";
import {getOutfitCategories} from "../../api/OutfitCategoryApi.tsx";
import {useWardrobeLiveUpdate} from "../../custom_hooks/wardrobeLiveUpdate.tsx";

/**
 * MyOutfits.tsx
 *
 * Displays all created outfits in card-style layout.
 * - Fetches outfits, outfit categories, and clothing item data
 * - Supports live updates via wardrobe hook
 * - Filters outfits by selected category
 * - Uses OutfitSlider to show each outfit's clothing items
 */

const BASE_URL = 'http://localhost:3000';

// Interface for the display structure of an outfit
interface IDisplayOutfit {
  id: string;
  name: string;
  category: string;
  clothingItems: IClothingItem[];
}

const MyOutfits: React.FC = () => {
  const [outfits, setOutfits] = useState<IOutfit[]>([]);
  const [allClothingItems, setAllClothingItems] = useState<IClothingItem[]>([]);
  const [outfitCategories, setOutfitCategories] = useState<IOutfitCategory[]>([]);
  const [displayOutfits, setDisplayOutfits] = useState<IDisplayOutfit[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  // Update clothing items live (inWardrobe status, etc.)
  useWardrobeLiveUpdate(setAllClothingItems);

   // Fetch outfits and categories from the backend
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

  // When outfits are loaded or changed, extract all clothing items and prepare display data
  useEffect(() => {
    if (outfits.length > 0) {
       const allItems = outfits.map((outfit) =>
          Object.values(outfit)
            .filter(val => Array.isArray(val))
            .flat()
        )
        .flat() as IClothingItem[];
      setAllClothingItems(allItems);

      const transformed = outfits.map((outfit) => {
        const clothingItems = Object.values(outfit)
          .filter(val => Array.isArray(val))
          .flat()
          .map(item => ({
            ...item,
            imagePath: item.imagePath ? `${BASE_URL}/${item.imagePath}` : "" //add prefix for imagePath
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

  /*
  Synchronize displayOutfits when clothing items are updated (by live update)
  This ensures that each outfit always displays the latest clothing item data (e.g. inWardrobe status)
  after a live update, by replacing each item in the outfit with the updated version from allClothingItems.
  */
  useEffect(() => {
  if (allClothingItems.length > 0 && displayOutfits.length > 0) {
    const updatedDisplayOutfits = displayOutfits.map(outfit => ({
      ...outfit,
      clothingItems: outfit.clothingItems.map(item => {
        // Find the updated clothing item by ID, or use the original if not found
        const updated = allClothingItems.find(updated => updated._id === item._id) || item;
        // Ensure the image path is always prefixed with BASE_URL
        return {
          ...updated,
          imagePath: updated.imagePath ? `${BASE_URL}/${updated.imagePath.replace(`${BASE_URL}/`, "")}` : ""
        };
      }),
    }));
    setDisplayOutfits(updatedDisplayOutfits);
  }
}, [allClothingItems]);

  // Prepare the list of available categories for the filter dropdown
  const availableCategories = Object.values(outfitCategories);
  // Filter outfits by the selected category
  const filteredOutfits =
    selectedCategory === "all"
      ? displayOutfits
      : displayOutfits.filter((outfit) => outfit.category === selectedCategory);


  // Render the main content: either a message if no outfits, or the list of outfits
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
        {/* Filter dropdown for outfit categories */}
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
        {/* Main content (outfit cards or message) */}
        <div className="">{renderContent()}</div>
        <br />
      </div>
    </div>
  );
};

export default MyOutfits;
