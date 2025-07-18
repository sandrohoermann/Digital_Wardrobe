import React from "react";
import "./TextBox.css"
/**
 * TextBox.tsx
 *
 * A reusable input component for text entry.
 * - Displays a text field with optional placeholder
 * - Calls `onChange` when the value is updated
 */

type TextBoxProps = {
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
};

const TextBox: React.FC<TextBoxProps> = ({ value, onChange, placeholder }) => {
    return (
        <div>
            {/* Text input field */}
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)} // Pass updated value to parent
                placeholder={placeholder || "Select..."} // Fallback placeholder if none is provided
            />
        </div>
    );
};

export default TextBox;