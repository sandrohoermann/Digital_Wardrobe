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

//Creates fields to be added to interface
type ClothingCategoryFields = {
  //fields are optional for creating and updating outfits
  [key in ClothingCategory]?: string[];
};
interface OutfitBase {
    _id: string;
    name: string;
    fav: boolean;
    outfitCategory: string;
}

//Combines categories from ClothingCategory with the fields that are not dynamically created
type Outfit = OutfitBase & ClothingCategoryFields;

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


export const createOutfit = async (outfitData: Omit<Outfit, "_id">): Promise<Outfit> => {          //never noch mit OutfitInterface ersetzen
    const response = await fetch(`${baseUrl}/createOutfit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(outfitData),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error||"Failed to create outfit");
    }

    const result = await response.json();
    return result.item as Outfit;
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


export const deleteOutfit = async (_id: string) => {
    const res = await fetch(`${baseUrl}/${_id}`, {
        method: "DELETE",
        credentials: "include",
    });

    //Error message should be visible even if it is not sent in json (for uncaught errors that send html back)
    let response;
    if (res.status !== 204) {
        try {
            response = await res.json();
        } catch (err) {
            const text = await res.text(); // fallback for non-JSON responses
            console.error("Could not parse JSON. Raw response:", text);
        }
    }


    return await response.json();
};

