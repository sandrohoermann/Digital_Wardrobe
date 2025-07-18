import React, {useRef, useState} from "react";
import "./ImagePickerButton.css";
/**
 * ImagePickerDropdown.tsx
 *
 * A component that lets users choose and preview an image file.
 * - Displays a dropdown with file input trigger
 * - Only allows image selection (accept="image/*")
 * - Shows a preview of the selected image
 * - Calls `onImageSelect` callback with the selected file
 */

interface ImagePickerDropdownProps {
  onImageSelect?: (file: File) => void;
}

const ImagePickerDropdown: React.FC<ImagePickerDropdownProps> = ({ onImageSelect }) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null); // Hidden file input ref
    const [imageURL, setImageURL] = useState<string | null>(null); // Stores preview URL
    const [showMenu, setShowMenu] = useState(false); // Controls dropdown visibility

    // Triggers the hidden file input with specified accept type
    const triggerFilePicker = (acceptType: string) => {
        const input = fileInputRef.current;
        if (input) {
            input.accept = acceptType;
            input.click();
        }
    };


    // Handles file selection and preview generation
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const objectURL = URL.createObjectURL(file); // Create preview URL
        setImageURL(objectURL);
        setShowMenu(false);
        if (onImageSelect) {
          onImageSelect(file); // Notify parent
        }
      }
    };



    return (
        <div className="upload-picture">
        <div className="centered-wrapper">
            <div className="dropdown-container">
                {/* Main dropdown button */}
                <button className="dropdown-button" onClick={() => setShowMenu(!showMenu)}>
                    Choose Picture ▾
                </button>

                {/* Dropdown options */}
                {showMenu && (
                    <div className="dropdown-menu">
                        <div onClick={() => triggerFilePicker("image/*")}>gallery</div>
                    </div>
                )}
            </div>
        </div>

        {/* Hidden file input and image preview */}
        <div className="uploaded-picture">
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{display: "none"}}
                onChange={handleFileChange}
            />

            {/* Image preview if one is selected */}
            {imageURL && (
                <img className="image-preview"
                     src={imageURL}
                     alt="Vorschau"
                />

            )} </div>
        </div>
    );
};

export default ImagePickerDropdown;
