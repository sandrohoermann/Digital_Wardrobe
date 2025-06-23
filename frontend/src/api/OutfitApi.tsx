const baseUrl = "http://localhost:3000/api1/outfit";


//defining category to prevent type error in update outfit
export const clothingCategories = [
    'top',
    'bottom',
    'onePiece',
    'shoes',
    'headwear',
    'tights',
    'accessories'
] as const;

export type ClothingCategory = typeof clothingCategories[number];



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


export const updateOutfit = async (
    outfitId: string,
    updateData: Record<string, any>
): Promise<any> => {

    console.log("beginning of update")
    // Restrict updates to allowed Outfit fields
    const allowedUpdates = ["name", "fav", "outfitCategory", ...clothingCategories];
    const updates = Object.keys(updateData);

    const validOperation = updates.every(field => allowedUpdates.includes(field));
    if (!validOperation) {
        throw new Error("Invalid operation: only existing fields allowed for updates");
    }

    // Validate format of clothing category arrays
    for (const category of clothingCategories) {
        if (updateData[category] && !Array.isArray(updateData[category])) {
            throw new Error(`Invalid data type for category ${category}. Must be string array.`);
        }
    }

    try {
        const response = await fetch(`${baseUrl}/${outfitId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updateData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || "Unknown error while updating outfit");
        }

        const data = await response.json();
        return data.updatedOutfit;

    } catch (error) {
        console.error("Error updating outfit:", error);
        throw error;
    }
};