const baseUrl = "http://localhost:3000/outfit-category";

export const getCategories = async () => {
    const response = await fetch(`${baseUrl}/getCategories`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch outfit categories");
    }

    return await response.json();
};


export const deleteOutfitCategory = async (outfitCategoryId: string) => {

    const response = await fetch(`${baseUrl}/${outfitCategoryId}`, {
    method: "DELETE",
    credentials: "include",
    });

    const contentType = response.headers.get("content-type");

    if (!response.ok) {

        if (contentType && contentType.includes("application/json")) {

            const errorData = await response.json();
            throw new Error(errorData.error || "Failed to delete outfit category");

        } else {
            
            const text = await response.text();
            throw new Error("Unexpected error: " + text);
        }
    }

    return await response.json();
};
