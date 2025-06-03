


export const getClothingItems = async () => {
    const response = await fetch('http://localhost:3000/api1/clothing-items/getClothingItems');
    if (!response.ok) {
        throw new Error('Failed to fetch clothing items');
    }

    return await response.json();
};




export default function Index() {
    return (
        <>
        </>
    );
}

