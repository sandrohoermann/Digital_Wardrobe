const baseUrl = "http://localhost:3000/api/outfit-category";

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
