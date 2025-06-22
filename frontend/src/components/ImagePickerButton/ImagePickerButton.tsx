import React, {useRef, useState} from "react";
import "./ImagePickerButton.css";

interface ImagePickerDropdownProps {
  onImageSelect?: (file: File) => void;
}

const ImagePickerDropdown: React.FC<ImagePickerDropdownProps> = ({ onImageSelect }) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [imageURL, setImageURL] = useState<string | null>(null);
    const [showMenu, setShowMenu] = useState(false);

    const triggerFilePicker = (acceptType: string) => {
        const input = fileInputRef.current;
        if (input) {
            input.accept = acceptType;
            input.click();
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const objectURL = URL.createObjectURL(file);
        setImageURL(objectURL);
        setShowMenu(false);
        if (onImageSelect) {
          onImageSelect(file);
        }
      }
    };



    return (
        <div className="upload-picture">
        <div className="centered-wrapper">
            <div className="dropdown-container">
                <button className="dropdown-button" onClick={() => setShowMenu(!showMenu)}>
                    Choose Picture ▾
                </button>

                {showMenu && (
                    <div className="dropdown-menu">
                        <div onClick={() => triggerFilePicker("image/*")}>gallery</div>
                        <div onClick={() => triggerFilePicker("*/*")}>files</div>
                    </div>
                )}
            </div>
        </div>
        <div className="uploaded-picture">
            <input
                ref={fileInputRef}
                type="file"
                style={{display: "none"}}
                onChange={handleFileChange}
            />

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
