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



export const deleteOutfit = async (_id: string) => {
    const response = await fetch(`${baseUrl}/${_id}`, {
        method: "DELETE",
        credentials: "include",
    });

    //Error message should be visible even if it is not sent in json (for uncaught errors that send html back)
    const contentType = response.headers.get("content-type");

    if (!response.ok) {

        if (contentType && contentType.includes("application/json")) {

            const errorData = await response.json();
            throw new Error(errorData.error || `Outfit deletion failed with status ${response.status}`);

        } else {

            const text = await response.text();
            throw new Error("Unexpected error: " + text);
        }
    }


    return await response.json();
};
