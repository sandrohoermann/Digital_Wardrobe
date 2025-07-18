import { IClothingItem } from "../interfaces/ClothingItemInterface";

const BASE_URL = "http://localhost:3000/api1/clothing-items";

/**
 * Fetches all clothing items from the backend.
 *
 * - Sends a GET request to the backend route.
 * - `credentials: "include"` ensures that JWT cookies are sent with the request.
 */
export const getClothingItems = async (): Promise<IClothingItem[]> => {
  const response = await fetch(`${BASE_URL}/getClothingItems`, {
    method: "GET",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch clothing items");
  }

  let message = await response.json();
  return await message;
};

/**
 * Sends a POST request to create a new clothing item.
 *
 * - Uses `FormData` to handle file uploads (image).
 * - Sends form fields and image as multipart/form-data.
 * - Includes credentials for auth via cookie.
 * - Handles both JSON and unexpected (e.g., HTML) error responses.
 */
export const createClothingItem = async (item: {
  title: string;
  scannerId: string;
  category: string;
  size: string;
  color: string;
  image: File;
}): Promise<IClothingItem> => {
  const formData = new FormData();

  formData.append("title", item.title);
  formData.append("scannerId", item.scannerId);
  formData.append("category", item.category);
  formData.append("size", item.size);
  formData.append("color", item.color);
  formData.append("imagePath", item.image); // Image field must match backend name

  const response = await fetch(`${BASE_URL}/createClothingItem`, {
    method: "POST",
    body: formData,
    credentials: "include", // Send cookie for authentication
  });

  // Detect the response content type
  const contentType = response.headers.get("content-type");

  // Handle JSON error or unexpected HTML/text errors
  if (contentType && contentType.includes("application/json")) {
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to create clothing item");
    }

    const result = await response.json();
    return result.item as IClothingItem;
  } else {
    const text = await response.text();
    throw new Error("Unexpected response: " + text);
  }
};

/**
 * Updates an existing clothing item by ID.
 *
 * - Accepts partial updates via PATCH.
 * - Handles both text fields and optional image upload.
 * - Uses FormData to support mixed data types.
 */
export const updateClothingItem = async (
    clothingId: string,
    itemData: Partial<Omit<IClothingItem, "_id">> & { image?: File }
) => {
  const formData = new FormData();

  // Dynamically append only defined fields
  Object.entries(itemData).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (value instanceof File) {
        formData.append(key, value);
      } else {
        formData.append(key, String(value));
      }
    }
  });

  const response = await fetch(`${BASE_URL}/${clothingId}`, {
    method: "PATCH",
    body: formData,
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to update clothing item");
  }

  return await response.json();
};

/**
 * Deletes a clothing item by ID.
 *
 * - Sends DELETE request to backend.
 * - Gracefully handles JSON and HTML/text error responses.
 */
export const deleteClothingItem = async (_id: string) => {
  const response = await fetch(`${BASE_URL}/${_id}`, {
    method: "DELETE",
    credentials: "include",
  });

  const contentType = response.headers.get("content-type");

  if (!response.ok) {
    if (contentType && contentType.includes("application/json")) {
      const errorData = await response.json();
      throw new Error(
          errorData.error || `Deletion failed with status ${response.status}`
      );
    } else {
      const text = await response.text();
      throw new Error("Unexpected error: " + text);
    }
  }

  return await response.json();
};

/**
 * Fetches a single clothing item by ID.
 *
 * - Uses the ID in the route.
 * - Supports authenticated access via credentials.
 */
export const getItemById = async (_id: string): Promise<IClothingItem> => {
  const response = await fetch(`${BASE_URL}/${_id}`, {
    method: "GET",
    credentials: "include",
  });

  const contentType = response.headers.get("content-type");

  if (!response.ok) {
    if (contentType && contentType.includes("application/json")) {
      const errorData = await response.json();
      throw new Error(
          errorData.error || `Getting Item failed with status ${response.status}`
      );
    } else {
      const text = await response.text();
      throw new Error("Unexpected response: " + text);
    }
  }

  let message = await response.json();
  return await message;
};
