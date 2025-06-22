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
