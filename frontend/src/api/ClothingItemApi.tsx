
const baseUrl = "http://localhost:3000/api1/clothing-items";

interface ClothingItem {
   _id: string;            
  title: string;
  pngPath: string;
  inWardrobe: boolean;
  category: string;        
  numWear: number;
  size: string;
  color: string;
  fav: boolean;
}

export const getClothingItems = async (): Promise<ClothingItem[]> => {
      const response = await fetch(`${baseUrl}/getClothingItems`, {
            method: "GET",
            credentials: "include",
      });

      if (!response.ok) {
            throw new Error("Failed to fetch clothing items");
      }

      return await response.json();
};

export const createClothingItem = async (itemData: Omit<ClothingItem, "_id">) => {
      const response = await fetch(`${baseUrl}/createClothingItem`, {
            method: "POST",
            headers: {
                  "Content-Type": "application/json",
            },
            credentials: "include",
            body: JSON.stringify(itemData),
      });

      if (!response.ok) {
            throw new Error("Failed to create clothing item");
      }

      return await response.json();
};

export const deleteClothingItem = async (clothingId: string) => {
      const response = await fetch(`${baseUrl}/${clothingId}`, {
            method: "DELETE",
            credentials: "include",
      });

      if (!response.ok) {
            throw new Error("Failed to delete clothing item");
      }

      return await response.json();
};
