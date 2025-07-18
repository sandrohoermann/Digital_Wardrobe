import React, { useState } from "react";
import "./DeleteEditButton.css";
/**
 * DeleteEditButton.tsx
 *
 * A dropdown menu component for editing or deleting an outfit.
 * - Opens a small menu on click (⋮)
 * - Allows triggering edit and delete callbacks
 * - Closes the menu after an action is selected
 */

type OutfitMenuProps = {
    onEdit: () => void;
    onDelete: () => void;
};

const DeleteEditButton: React.FC<OutfitMenuProps> = ({ onEdit, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false); // Tracks whether the menu is open

    // Toggles the visibility of the dropdown menu
    const toggleMenu = () => setIsOpen(!isOpen);

    // Handles the "Edit" action
    const handleEdit = () => {
        onEdit(); // Call the parent-provided edit function
        setIsOpen(false); // Close the menu after action
    };

    // Handles the "Delete" action
    const handleDelete = () => {
        onDelete();  // Call the parent-provided delete function
        setIsOpen(false); // Close the menu after action
    };

    return (
        <div className="menu-wrapper">
            {/* Menu toggle button (three dots) */}
            <button className="menu-button" onClick={toggleMenu}>⋮</button>
            {/* Dropdown menu appears if menu is open */}
            {isOpen && (
                <div className="dropdown-menu">
                    <button onClick={handleEdit}>Edit Outfit</button>
                    <button onClick={handleDelete}>Delete Outfit</button>
                </div>
            )}
        </div>
    );
};

export default DeleteEditButton;