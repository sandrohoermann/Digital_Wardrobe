const baseUrl = "http://localhost:3000/api1/outfit";



interface Outfit {
    _id: string;
    name: string;
    fav: boolean;
    outfitCategory: string;
    [key: string]: any;
}

export const getOutfits = async () :Promise<Outfit> => {
    const response = await fetch(`${baseUrl}/getOutfits`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch outfits");
    }
    let message = await response.json();
    console.log(`Returning all Outfits: ${JSON.stringify(message, null, 2)}`); // detailed logging remove later
    return await message;
};


export const createOutfit = async (outfitData: never) => {          //never noch mit OutfitInterface ersetzen
    const response = await fetch(`${baseUrl}/createOutfit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(outfitData),
    });

    if (!response.ok) {
        throw new Error("Failed to create outfit");
    }

    return await response.json();
};
