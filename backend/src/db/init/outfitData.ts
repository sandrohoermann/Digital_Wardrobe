/**
 * @file
 * Contains seed data for the Outfit collection.
 * Each object represents an outfit with references to clothing item and outfit category IDs.
 * Used for populating the database with initial outfit examples.
 */

export const outfitSeedData = [
    {
        name: "Casual Layers",
        fav: false,
        outfitCategory: "6831daaf0555f95357cc68a4", // Casual
        top: ["6831daaf0555f95357cc688f", "6831daae0555f95357cc684c"],   // cardigan_001, tank_top_001
        bottom: ["6831daaf0555f95357cc6895"],        // shorts_001
        onePiece: [],
        shoes: ["6831daaf0555f95357cc68a1"], // sneakers_001
        headwear: [],
        tights: [],   
        accessories: [],
    },
    {
        name: "Summer Minimal",
        fav: true,
        outfitCategory: "6831daaf0555f95357cc68b3", // Summer
        top: ["6831daae0555f95357cc6853"], // shirt_001
        bottom: ["6831daaf0555f95357cc6895"],       // shorts_001
        onePiece: [],
        shoes: ["6831daaf0555f95357cc6862"], // sandals_001
        headwear: [],
        tights: [],
        accessories: []
    },
    {
        name: "Office Fit",
        fav: false,
        outfitCategory: "6831daaf0555f95357cc68a7", // Business
        top: ["6831daaf0555f95357cc688f"],          // cardigan_001
        bottom: ["6831daaf0555f95357cc686b"],       // trousers_001
        onePiece: [],
        shoes: ["6831daae0555f95357cc6856"],        // kitten_heels_001
        headwear: [],
        tights: ["6831daaf0555f95357cc6889"],       // tights_001
        accessories: ["6831daaf0555f95357cc6892"]   // necklace_001
    },
    {
        name: "Green Party Look",
        fav: true,
        outfitCategory: "6831daaf0555f95357cc68ad", // Party
        top: [],         
        bottom: [],
        onePiece: ["6831daaf0555f95357cc685f"], //dress_001
        shoes: ["6831daae0555f95357cc6856"],    // kitten_heels_001
        headwear: ["6831daaf0555f95357cc6883"], // headband_001
        tights: [],
        accessories: ["6831daaf0555f95357cc6880"]   // belt_001
    },
    {
        name: "Layered Winter Walk",
        fav: false,
        outfitCategory: "6831daaf0555f95357cc68b0", // Winter
        top: ["6831daaf0555f95357cc689b", "6831daaf0555f95357cc6874"],      // sweater_001, coat_001
        bottom: ["6831daae0555f95357cc684f"],       // jeans_001
        onePiece: [],
        shoes: ["6831daaf0555f95357cc687d"],        // boots_001
        headwear: ["6831daae0555f95357cc6859"],     // beanie_001
        tights: ["6831daaf0555f95357cc6889"],       // tights_001
        accessories: ["6831daaf0555f95357cc6871"]   // scarf_001
    },
    {
        name: "Relaxed Sport Fit",
        fav: false,
        outfitCategory: "6831daaf0555f95357cc68aa", // Sport
        top: ["6831daae0555f95357cc6853"],      // shirt_001
        bottom: ["6831daaf0555f95357cc6895"],   // shorts_001
        onePiece: [],
        shoes: ["6831daaf0555f95357cc68a1"],    // sneakers_001
        headwear: [],
        tights: [],
        accessories: []
    },
    {
        _id: "6831daaf0555f95357cc68c8",
        name: "Everyday Light Fit",
        fav: false,
        outfitCategory: "6831daaf0555f95357cc68a4", // Casual
        top: ["6831daae0555f95357cc6853"],          // shirt_001
        bottom: [],
        onePiece: ["6831daaf0555f95357cc6886"],     // overalls_001
        shoes: ["6831daaf0555f95357cc68a1"],        // sneakers_001
        headwear: [],
        tights: [],
        accessories: []
    }
]