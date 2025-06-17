import ClothesBox from "../../components/ClothesBox/ClothesBox.tsx";
import TextBox from "../../components/TextBox/TextBox.tsx";
const CreateOutfit = () => {
    return (
        <div>
            <div className="create-outfit-description">
                <h1>Create Outfit</h1>
                <h2>Click on the items to select</h2>
            </div>
            <div className="outline-box">
                <div className="add-title">
                    <p>Title of your Outfit</p>
                    <TextBox/>
                </div>
                <div className="outfit-box"><ClothesBox/></div>
                <div className="outfit-box"><ClothesBox/></div>
                <div className="outfit-box"><ClothesBox/></div>
                <div className="outfit-box"><ClothesBox/></div>
                <div className="submit-button">
                    <button className="submit">Submit</button>
                    {/* send to backend*/}
                </div>
            </div>

            <a href="/frontend/public">Go to Home</a>
        </div>
    )
};

export default CreateOutfit;