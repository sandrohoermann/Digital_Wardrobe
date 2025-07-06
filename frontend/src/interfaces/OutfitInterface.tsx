import { ClothingCategory } from "../../../backend/src/constants/clothingCategories";


//Creates fields to be added to interface
type ClothingCategoryFields = {
  //fields are optional for creating and updating outfits
  [key in ClothingCategory]?: string[];
};

//Combine dynamically created fields with rest of fields
export interface IOutfit extends ClothingCategoryFields{
    _id: string;
    name: string;
    fav?: boolean;
    outfitCategory: string;
}

