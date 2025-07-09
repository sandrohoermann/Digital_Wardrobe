export const CLOTHING_CATEGORIES = [
    'top',
    'bottom',
    'onePiece',
    'shoes',
    'headwear',
    'tights',
    'accessories'
] as const;

export type ClothingCategory = typeof CLOTHING_CATEGORIES[number];