import React from "react";
import "./TextBox.css"

type TextBoxProps = {
    value: string;
    onChange: (val: string) => void;
    placeholder?: string;
};

const TextBox: React.FC<TextBoxProps> = ({ value, onChange, placeholder }) => {
    return (
        <div>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder || "Select..."}
            />
        </div>
    );
};

export default TextBox;