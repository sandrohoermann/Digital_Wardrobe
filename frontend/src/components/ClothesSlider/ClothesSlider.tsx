import React, { useState } from "react";
import ClothesBox from "../ClothesBox/ClothesBox.tsx";
import "./ClothesSlider.css";
import { ClothingCategory } from "../../../../backend/src/constants/clothingCategories.ts";
import { IClothingItem } from "../../interfaces/ClothingItemInterface.tsx";
/**
 * ClothesSlider.tsx
 *
 * This component displays a horizontal slider of clothing items for a specific category.
 * - Shows 4 items per page
 * - Allows selecting items (highlighted with an overlay)
 * - Includes navigation buttons to scroll left/right
 *
 * Props:
 * - items: Array of clothing items to display
 * - category: The clothing category to which the items belong
 * - onSelectItem: Callback triggered when an item is clicked
 * - selectedItemIds: Optional list of currently selected item IDs
 */

type ClothesSliderProps = {
  items: IClothingItem[];
  category: ClothingCategory;
  onSelectItem: (category: ClothingCategory, itemId: string) => void;
  selectedItemIds?: string[];
};

const ClothesSlider: React.FC<ClothesSliderProps> = ({
  items,
  category,
  onSelectItem,
  selectedItemIds = [],
}) => {
  const [currentPage, setCurrentPage] = useState(0); // Tracks current page index
  const itemsPerPage = 4; // Number of items shown per page

  // Calculate maximum number of pages
  const maxPage = Math.ceil(items.length / itemsPerPage) - 1;

  // Go to the next page
  const handleNext = () => {
    if (currentPage < maxPage) {
      setCurrentPage(currentPage + 1);
    }
  };

// Go to the previous page
  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  // Get the items to display on the current page
  const currentItems = items.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );

  return (
    <div className="slider-wrapper">
      {/* Previous page button */}
      <button onClick={handlePrev} disabled={currentPage === 0}>
        ←
      </button>
      {/* Container for visible clothes */}
      <div className="slider-content">
        {currentItems.map((item) => {
          const isSelected = selectedItemIds.includes(item._id); // Check if item is selected
          return (
            <div
              className={`slider-item ${
                selectedItemIds.includes(item._id) ? "selected" : ""
              }`}
              key={item._id}
              onClick={() => onSelectItem(category, item._id)} // Trigger selection callback
            >
              {/* Render clothing item */}
              <ClothesBox
                title={item.title}
                category={item.category}
                inWardrobe={item.inWardrobe}
                fav={item.fav}
                imagePath={item.imagePath}
              />

              {/* Selection overlay */}
              {isSelected && <div className="overlay"></div>}
            </div>
          );
        })}
        ;
      </div>
      {/* Next page button */}
      <button onClick={handleNext} disabled={currentPage === maxPage}>
        →
      </button>
    </div>
  );
};

export default ClothesSlider;
