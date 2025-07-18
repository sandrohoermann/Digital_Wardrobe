/**
 * @file
 * Defines the available clothing categories for clothing items.
 * Provides a constant array of category names and a corresponding TypeScript type.
 */
export const CLOTHING_CATEGORIES = [
    'top',
    'bottom',
    'onePiece',
    'shoes',
    'headwear',
    'tights',
    'accessories'
] as const;

/**
 * Type representing a single clothing category.
 * This is a union type of all possible category string values.
 * Example: 'top' | 'bottom' | 'onePiece' | ...
 */
export type ClothingCategory = typeof CLOTHING_CATEGORIES[number];