const baseUrl = "http://localhost:3000/outfit-category";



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

    if (contentType && contentType.includes("application/json")) {

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Outfit Category creation failed with status ${response.status}`);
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

    const contentType = response.headers.get("content-type");

    if (contentType && contentType.includes("application/json")) {
        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || `Failed to fetch outfit categories, status: ${response.status}`);
        }

        return result;

    } else {
        const text = await response.text();
        throw new Error("Unexpected response: " + text);
    }
};


export const updateOutfitCategory = async (
    outfitCategoryId: string,
    categoryData: {
        name: string,
        description: string
    }
) => {

    const formData = new FormData();

    // only append defined values
    Object.entries(categoryData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
            formData.append(key, value);
        }
    })

    const response = await fetch(`${baseUrl}/${outfitCategoryId}`, {
        method: "PATCH",
        body: formData,
        credentials: "include",
    });

    const contentType = response.headers.get("content-type");

    if (contentType && contentType.includes("application/json")) {

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || `Update failed with status ${response.status}`);
        }

        return result;

    } else {
        const text = await response.text();
        throw new Error("Unexpected response: " + text);
    }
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
            throw new Error(errorData.error || `Deletion failed with status ${response.status}`);

        } else {

            const text = await response.text();
            throw new Error("Unexpected error: " + text);
        }
    }

    return await response.json();
};
