import React from "react";
import "./ComboxField.css"

interface ComboxFieldProps {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    placeholder?: string;
}

const ComboxField: React.FC<ComboxFieldProps> = ({ value, onChange, options, placeholder }) => {
    const id = React.useId();


    return (
        <div className="combo-wrapper">
            <input
                list={id}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder || "Select..."}
            />
            <datalist id={id}>
                {options.map((opt, index) => (
                    <option key={index} value={opt} />
                ))}
            </datalist>
        </div>
    );
};

export default ComboxField;
