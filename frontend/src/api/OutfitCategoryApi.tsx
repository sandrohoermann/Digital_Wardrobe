const baseUrl = "http://localhost:3000/outfit-category";

interface OutfitCategory {
    name: string,
    dateCreated: Date,
    description?: string,
}


export const createOutfitCategory = async (category: {
    name: string,
    description: string
}) => {

    const formData = new FormData();

    formData.append("name", category.name);
    formData.append("description", category.description);

    const response = await fetch(`${baseUrl}/createOutfitCategory`, {
        method: "POST",
        body: formData,
        credentials: "include", 
    });

    //Error message should be visible even if it is not sent in json (for uncaught errors that send html back)
    const contentType = response.headers.get("content-type");

    if(contentType && contentType.includes("application/json")) {

        if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create outfit category");
        }

    return await response.json();


    } else {
        const text = await response.text();
        throw new Error("Unexpected response: " + text);
    }
};



export const getOutfitCategories = async () => {
    const response = await fetch(`${baseUrl}/getOutfitCategories`, {
        method: "GET",
        credentials: "include",
    });

    if (!response.ok) {
        throw new Error("Failed to fetch outfit categories");
    }

    return await response.json();
};
