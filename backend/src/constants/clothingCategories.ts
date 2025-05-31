export const clothingCategories = [
    'top', 
    'bottom',
    'onePiece',
    'shoes',
    'headwear',
    'tights',
    'accessories'
 ] as const;
 
 export type ClothingCategory = typeof clothingCategories[number];