/**
 * This file defines two interfaces representing outfits in different contexts:
 *
 * 1. IOutfitOnlyId:
 *    - Used when sending new outfit data to the server.
 *    - Contains only the IDs of clothing items and the outfit category.
 *
 * 2. IOutfit:
 *    - Represents outfits received from the backend.
 *    - Includes full objects for clothing items and the outfit category instead of just their IDs.
 */

import { ClothingCategory } from "../../../backend/src/constants/clothingCategories";
import { IClothingItem } from "./ClothingItemInterface";
import { IOutfitCategory } from "./OutfitCategoryInterface";

/* 
Defines an object with optional keys based on ClothingCategory,
where each value is an array of clothing item IDs.
*/
type ClothingCategoryFieldsOnlyId = {
  [key in ClothingCategory]?: string[];
};

/*
Interface for outfits being sent to the server.
Contains only clothing item IDs and the outfit category ID.
*/
export interface IOutfitOnlyId extends ClothingCategoryFieldsOnlyId {
  _id: string;
  name: string;
  fav?: boolean;
  outfitCategory: string;
}

/*
Defines an object with optional keys based on ClothingCategory,
where each value is an array of full clothing item objects.
*/
type ClothingCategoryFields = {
  [key in ClothingCategory]?: IClothingItem[];
};

/*
Interface for outfits received from the server.
Contains full clothing item objects and a full outfit category object.
*/
export interface IOutfit extends ClothingCategoryFields {
  _id: string;
  name: string;
  fav?: boolean;
  outfitCategory: IOutfitCategory;
}

