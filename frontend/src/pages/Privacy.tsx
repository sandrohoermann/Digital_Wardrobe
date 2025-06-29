import {getClothingItems} from "../api/ClothingItemApi.tsx";
import {
    Button,
} from "@mui/material";



const Privacy = () => {
    return (
        <div>
            <h1>Privacy</h1>
            <Button
                onClick={getClothingItems}>

            </Button>
            <a href="/">Go to Home</a>
        </div>
    )
};

export default Privacy