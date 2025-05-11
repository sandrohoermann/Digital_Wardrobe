import express from "express";
import { createOutfitCategory, deleteOutfitCategory } from "../controller/outfitCategoryController";


const outfitCategoryRouter = express.Router();

// endpoint for creating an OutfitCategory
outfitCategoryRouter.post("/createOutfitCategory", createOutfitCategory)

// endpoint for deleting an OutfitCategory
outfitCategoryRouter.delete("/:outfitCategoryName", deleteOutfitCategory);


export default outfitCategoryRouter;