


export const getAllClothingItems = async () => {
    const response = await fetch('http://localhost:3000/api1/clothing-items/getClothingItems');
    if (!response.ok) {
        throw new Error('Failed to fetch clothing items');
    }
    console.log("Response from getAllClothingItems:", response);
    return await response.json();
};




// export async function getAllClothingItems(): Promise<ClothingItemResponse> {
//     const res = await fetch('http://localhost:3000/clothing-items/getClothingItems');
//     return res.json();
// }

export default function Index() {
    return (
        <>
        </>
    );
}

