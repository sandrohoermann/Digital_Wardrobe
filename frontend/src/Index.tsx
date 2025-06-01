


import { useEffect, useState } from 'react';

export async function GetAllClothingItems() {
    const [message, setMessage] = useState('');

    useEffect(() => {
        fetch('http://localhost:3000/clothing-items/getClothingItems"')
            .then(res => res.json())
            .then(data => setMessage(data.message));
    }, []);

    return <div>{message}</div>;
}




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

