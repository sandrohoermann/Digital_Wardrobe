interface ClothingItem {
    _id: string;
    title: string;
    pngPath: string;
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
    return await message;
};




export default function Index() {
    return (
        <>
        </>
    );
}

