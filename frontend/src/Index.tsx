interface ClothingItem {
    _id: string;
    title: string;
    imagePath: string;
    inWardrobe: boolean;
    category: string;
    numWear: number;
    size: string;
    color: string;
    fav: boolean;
}


export const getClothingItems = async () : Promise<ClothingItem> => {
    const response = await fetch('http://localhost:3000/api1/clothing-items/getClothingItems');
    if (!response.ok) {
        throw new Error('Failed to fetch clothing items');
    }
    let message = await response.json();
    console.log(`Returning all ClothingItems: ${JSON.stringify(message, null, 2)}`); // detailed logging remove later
    return await message;
};




export default function Index() {
    return (
        <>
        </>
    );
}

