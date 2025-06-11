import React, {useState} from "react";
import "./ComboxField.css";

//todo: import backend endpoints
const DropdownInput: React.FC = () => {
    const [value, setValue] = useState("");
    const options = ["T-Shirt", "Jeans", "Jacket", "Sneakers"];

    return (
        <div>
            <input
                list="clothing-options"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Insert or choose"
            />
            <datalist id="clothing-options">
                {options.map((option, index) => (
                    <option key={index} value={option}/>
                ))}
            </datalist>
        </div>
    );
};

export default DropdownInput;