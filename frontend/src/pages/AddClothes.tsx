import './AddClothes.css';
import ComboxField from "../components/ComboxField/ComboxField.tsx";
import TextBox from "../components/TextBox/TextBox.tsx";

const AddClothes = () => {
    return (
        <div>
            <h1>AddClothes</h1>
            <div className="outline-box">
                <div className="box-head">
                    <div className="button-upload">
                        <button className="button-upload-photo">UPLOAD PHOTO</button>
                    </div>
                </div>
                <div className="space-holder"></div>
                <div className="clothes-selection-buttons">
                    <div className="add-clothes-title">
                        <p>Title</p>
                        <TextBox/>
                    </div>
                    <div className="add-clothes-brand">
                        <p>Size</p>
                        <ComboxField/>
                    </div>
                    <div className="add-clothes-type">
                        <p>Color</p>
                        <ComboxField/>
                    </div>
                    <div className="submit-button">
                        <button className="submit">Submit</button>
                        {/* send to backend*/}
                    </div>
                </div>

            </div>
            <br/>
        </div>
    )
};

export default AddClothes;