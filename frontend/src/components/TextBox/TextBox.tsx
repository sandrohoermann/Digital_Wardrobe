import React from "react";
import "./TextBox.css"

type TextBoxProps = {
    value: string;
    onChange: (val: string) => void;
};

const TextBox: React.FC<TextBoxProps> = ({ value, onChange }) => {
    return (
        <div>
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Insert your title"
            />
        </div>
    );
};

export default TextBox;