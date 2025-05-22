const baseUrl = "http://localhost:3000/api1/outfit";

export const getOutfits = async () => {
    const response = await fetch(`${baseUrl}/getOutfits`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch outfits");
    }

    return await response.json();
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
