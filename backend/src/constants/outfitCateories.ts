export const outfitCategories = [
    "summer",
    "business",
    "casual",
    "sport / active wear",
    "winter",
    "evening / night out",
    "formal",
    "beach / vacation",
    "outdoor"
] as const;

export type OutfitCategories = typeof outfitCategories[number];