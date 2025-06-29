import "./MyWardrobe.css";
import {Link} from 'react-router-dom';
import myWardrobe from "../../components/assets/myClothes.png"



const MyWardrobe = () => {



    return (
        <>
            <div>
                <h1>My Wardrobe </h1>
                <div className="formatting-left-and-right">
                    <Link to="/MyOutfits" className="Link-box-my-outfits">
                        <div className="left-box-go-to-outfit">
                            <h2>My Outfits</h2>
                            <div className="my-wardrobe-content">

                            </div>
                        </div>
                    </Link>
                    <Link to="/MyClothes" className="Link-box-my-clothes">
                        <div className="right-box-go-to-my-clothes">
                            <h2>My Clothes</h2>
                            <div>
                                <div className="my-wardrobe-content">
                                    <img src={myWardrobe} alt="My Wardrobe"/>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <div className="bottom-empty-space">
                    </div>
                </div>
            </div>
        </>
    )
};

export default MyWardrobe;