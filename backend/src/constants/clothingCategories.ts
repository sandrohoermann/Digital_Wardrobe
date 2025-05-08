export const clothingCategories = [
    'top', 
    'bottom',
    'one-piece',
    'shoes',
    'headwear',
    'tights',
    'accessories'
 ] as const;
 
 export type ClothingCategory = typeof clothingCategories[number];