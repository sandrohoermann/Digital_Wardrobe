import React, { useState } from "react";
import "./TextBox.css"

const SimpleTextInput: React.FC = () => {
    const [text, setText] = useState("");

    return (
        <div>
            <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Insert your title"
            />
        </div>
    );
};

export default SimpleTextInput;