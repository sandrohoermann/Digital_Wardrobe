import React, { useState } from "react";
import "./DeleteEditButton.css";

type OutfitMenuProps = {
    onEdit: () => void;
    onDelete: () => void;
};

const DeleteEditButton: React.FC<OutfitMenuProps> = ({ onEdit, onDelete }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const handleEdit = () => {
        onEdit();
        setIsOpen(false);
    };

    const handleDelete = () => {
        onDelete();
        setIsOpen(false);
    };

    return (
        <div className="menu-wrapper">
            <button className="menu-button" onClick={toggleMenu}>⋮</button>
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