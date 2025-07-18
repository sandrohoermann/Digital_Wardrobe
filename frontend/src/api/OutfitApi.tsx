import { CLOTHING_CATEGORIES } from "../../../backend/src/constants/clothingCategories";
import { IOutfit, IOutfitOnlyId } from "../interfaces/OutfitInterface";

const BASE_URL = "http://localhost:3000/api1/outfit";


/**
 * Fetches all outfits from the backend.
 * Returns a Promise resolving to an array of Outfit objects.
 */
export const getOutfits = async (): Promise<IOutfit[]> => {
  const response = await fetch(`${BASE_URL}/getOutfits`, {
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

/**
 * Sends a new outfit to the backend for creation.
 * Requires all fields except `_id` (which will be generated server-side).
 *
 * @param outfitData - Object containing outfit name, categories, and selected item IDs.
 * @returns The newly created Outfit.
 */
export const createOutfit = async (
  outfitData: Omit<IOutfitOnlyId, "_id">
): Promise<IOutfitOnlyId> => {
  const response = await fetch(`${BASE_URL}/createOutfit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify(outfitData),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Failed to create outfit");
  }

  const result = await response.json();
  return result.item as IOutfitOnlyId;
};

/**
 * Updates an existing outfit by ID.
 * Only fields from the allowed list (including all clothing categories) are accepted.
 * Validates input types before sending the request.
 *
 * @param outfitId - MongoDB ID of the outfit to update.
 * @param updateData - Object with updated fields (e.g. name, fav, or category arrays).
 * @returns The updated outfit.
 */
export const updateOutfit = async (
  outfitId: string,
  updateData: Record<string, any>
): Promise<any> => {
  console.log("beginning of update");
  // Restrict updates to allowed Outfit fields
  const allowedUpdates = [
    "name",
    "fav",
    "outfitCategory",
    ...CLOTHING_CATEGORIES,
  ];
  const updates = Object.keys(updateData);

  const validOperation = updates.every((field) =>
    allowedUpdates.includes(field)
  );
  if (!validOperation) {
    throw new Error(
      "Invalid operation: only existing fields allowed for updates"
    );
  }

  // Validate format of clothing category arrays
  for (const category of CLOTHING_CATEGORIES) {
    if (updateData[category] && !Array.isArray(updateData[category])) {
      throw new Error(
        `Invalid data type for category ${category}. Must be string array.`
      );
    }
  }

  try {
    const response = await fetch(`${BASE_URL}/${outfitId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateData),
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


/**
 * Deletes an outfit by its ID.
 * Logs and handles both JSON and non-JSON error responses for robustness.
 *
 * @param _id - MongoDB ID of the outfit to delete.
 * @returns Backend response or error message.
 */

export const deleteOutfit = async (_id: string) => {
  const res = await fetch(`${BASE_URL}/${_id}`, {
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
