import "./AddClothes.css";
import ComboxField from "../components/ComboxField/ComboxField.tsx";
import TextBox from "../components/TextBox/TextBox.tsx";
import {useState} from "react";
import {CLOTHING_CATEGORIES, ClothingCategory,} from "../../../backend/src/constants/clothingCategories.ts";
import {createClothingItem} from "../api/ClothingItemApi.tsx";
import ImagePickerDropdown from "../components/ImagePickerButton/ImagePickerButton.tsx";
import {useParams} from "react-router-dom";

/**
 * AddClothes.tsx
 *
 * A form page for adding a new clothing item to the wardrobe.
 * - Allows image upload, text entry, and dropdown selection
 * - Submits clothing data to the backend
 * - Accepts a barcode from the route parameters (if scanned)
 */
const AddClothes = () => {
  const [category, setCategory] = useState<ClothingCategory | "">("");
  const [size, setSize] = useState("");
  const [color, setColor] = useState("");
  const [title, setTitle] = useState("");
  const [image, setImage] = useState<File | null>(null);

  // Optional barcode passed via route parameter
  const { barcode } = useParams();

  // Dropdown options
  const sizeOptions = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "one size"];
  const colorOptions = [
    "red",
    "blue",
    "black",
    "green",
    "white",
    "pink",
    "yellow",
    "orange",
    "beige",
    "gold",
    "silver",
    "multi color",
  ];

  return (
    <div>
      <h1>AddClothes</h1>
      <div className="outline-box">
        {/* Image upload area */}
        <div className="box-head">
          <div className="button-upload">
            <ImagePickerDropdown onImageSelect={(file) => setImage(file)} />
          </div>
        </div>
        <div className="space-holder"></div>
        {/* Form fields */}
        <div className="clothes-selection-buttons">
          {/* Title field */}
          <div className="add-clothes-title">
            <p>Title</p>
            <TextBox value={title} onChange={setTitle} />
          </div>
          {/* Category dropdown */}
          <div className="clothing-categories">
            <p>Clothing category</p>
            <ComboxField
              value={category}
              onChange={(val) => setCategory(val as ClothingCategory)}
              options={[...CLOTHING_CATEGORIES]}
              placeholder="Select category"
            />
          </div>
          {/* Size dropdown */}
          <div className="add-clothes-size">
            <p>Size</p>
            <ComboxField
              value={size}
              onChange={setSize}
              options={sizeOptions}
              placeholder="Select size"
            />
          </div>
          {/* Color dropdown */}
          <div className="add-clothes-color">
            <p>Color</p>
            <ComboxField
              value={color}
              onChange={setColor}
              options={colorOptions}
              placeholder="Select color"
            />
          </div>
          {/* Submit button */}
          <div className="submit-button">
            <button
              className="submit"
              onClick={async () => {
                if (!image) {
                  alert("Please select a picture");
                  return;
                }

                try {
                  await createClothingItem({
                    title,
                    scannerId: barcode || "",
                    category,
                    size,
                    color,
                    image,
                  });
                  alert("Clothing item successfully created!");
                } catch (err) {
                  alert("Error creating item: " + err);
                }
              }}
            >
              Submit
            </button>
          </div>
        </div>
      </div>
      <br />
    </div>
  );
};

export default AddClothes;
