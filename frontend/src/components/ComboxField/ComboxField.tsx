import React from "react";
import "./ComboxField.css"

/**
 * ComboxField.tsx
 *
 * A reusable combo box component (input with datalist suggestions).
 * - Supports typing or selecting from a predefined list of options
 * - Useful for lightweight dropdowns with text filtering
 */

interface ComboxFieldProps {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    placeholder?: string;
}

const ComboxField: React.FC<ComboxFieldProps> = ({ value, onChange, options, placeholder }) => {
    const id = React.useId(); // Generates a unique ID for the datalist


    return (
        <div className="combo-wrapper">
            {/* Input connected to datalist for suggestions */}
            <input
                list={id}
                value={value}
                onChange={(e) => onChange(e.target.value)} // Pass typed/selected value to parent
                placeholder={placeholder || "Select..."}
            />
            {/* Datalist with predefined options */}
            <datalist id={id}>
                {options.map((opt, index) => (
                    <option key={index} value={opt} />
                ))}
            </datalist>
        </div>
    );
};

export default ComboxField;
