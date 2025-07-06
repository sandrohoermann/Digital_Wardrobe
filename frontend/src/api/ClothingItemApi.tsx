const baseUrl = "http://localhost:3000/api1/clothing-items";

export interface ClothingItem {
  _id: string;
  scannerId: string;
  title: string;
  imagePath: string;
  inWardrobe: boolean;
  category: string;
  numWear: number;
  size: string;
  color: string;
  fav: boolean;
}



export const getClothingItems = async () : Promise<ClothingItem[]> => {
  const response = await fetch(`${baseUrl}/getClothingItems`, {
    method: "GET",
    credentials: "include",
  });
  if (!response.ok) {
    throw new Error('Failed to fetch clothing items');
  }
  let message = await response.json();
  return await message;
};



export const createClothingItem = async (item: {
  title: string;
  scannerId: string;
  category: string;
  size: string;
  color: string;
  image: File;
}) : Promise<ClothingItem> => {

  const formData = new FormData();

  formData.append("title", item.title);
  formData.append("scannerId", item.scannerId);
  formData.append("category", item.category);
  formData.append("size", item.size);
  formData.append("color", item.color);
  formData.append("imagePath", item.image); 

  const response = await fetch(`${baseUrl}/createClothingItem`, {
    method: "POST",
    body: formData,
    credentials: "include", 
  });

  //Error message should be visible even if it is not sent in json (for uncaught errors that send html back)
  const contentType = response.headers.get("content-type");

  if(contentType && contentType.includes("application/json")){

      if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Failed to create clothing item");
      }

   const result = await response.json();
   return result.item as ClothingItem;

} else {
      const text = await response.text();
      throw new Error("Unexpected response: " + text);
}

};

export const updateClothingItem = async (
  clothingId: string,
  itemData: Partial<Omit<ClothingItem, "_id">> & { image?: File }
) => {
  const formData = new FormData();

  Object.entries(itemData).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      if (value instanceof File) {
        formData.append(key, value);
      } else {
        formData.append(key, String(value));
      }
    }
  });

  const response = await fetch(`${baseUrl}/${clothingId}`, {
    method: "PATCH",
    body: formData,
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error("Failed to update clothing item");
  }

  return await response.json();
};



export const deleteClothingItem = async (_id: string) => {
  const response = await fetch(`${baseUrl}/${_id}`, {
    method: "DELETE",
    credentials: "include",
  });

  //Error message should be visible even if it is not sent in json (for uncaught errors that send html back)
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


export const getItemById = async (_id: string):Promise<ClothingItem> => {
  const response = await fetch(`${baseUrl}/${_id}`, {
    method: "GET",
    credentials: "include",
  })

  const contentType = response.headers.get("content-type");

  if (!response.ok){

    if (contentType && contentType.includes("application/json")) {

      const errorData = await response.json();
      throw new Error(errorData.error || `Getting Item failed with status ${response.status}`);

    }else {
        const text = await response.text();
        throw new Error("Unexpected response: " + text);
    }

  }

  let message =  await response.json();

  return await message;
}
