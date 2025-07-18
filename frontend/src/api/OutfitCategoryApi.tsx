const BASE_URL = "http://localhost:3000/api1/outfit-category";


/**
 * Sends a new outfit category to the backend for creation.
 * Accepts a name and optional description.
 *
 * @param category - Object with name and description fields for the new category
 * @returns The newly created OutfitCategory object
 * @throws Error if the response is not OK or has unexpected content type
 */
export const createOutfitCategory = async (category: { name: string; description: string }) => {
    const response = await fetch(`${BASE_URL}/createOutfitCategory`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(category),
        credentials: "include",
    });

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

/**
 * Fetches all available outfit categories from the backend.
 *
 * @returns Array of OutfitCategory objects
 * @throws Error if request fails or response is not JSON
 */

export const getOutfitCategories = async () => {
    
    const response = await fetch(`${BASE_URL}/getOutfitCategories`, {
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

/**
 * Updates an existing outfit category by its ID.
 * Accepts new name and description fields.
 *
 * @param outfitCategoryId - The MongoDB ID of the category to update
 * @param categoryData - Object containing updated name and/or description
 * @returns The updated OutfitCategory object
 * @throws Error if the update fails or response is malformed
 */

export const updateOutfitCategory = async (
    outfitCategoryId: string,
    categoryData: {
        name: string,
        description: string
    }
) => {
    const response = await fetch(`${BASE_URL}/${outfitCategoryId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(categoryData),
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


/**
 * Deletes an outfit category by its ID.
 * Includes robust handling for both JSON and non-JSON error responses.
 *
 * @param outfitCategoryId - The ID of the outfit category to delete
 * @returns The backend response (typically confirmation)
 * @throws Error if deletion fails or response format is invalid
 */

export const deleteOutfitCategory = async (outfitCategoryId: string) => {

    const response = await fetch(`${BASE_URL}/${outfitCategoryId}`, {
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
