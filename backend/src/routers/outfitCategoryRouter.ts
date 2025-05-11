import express from "express";
import { createOutfitCategory, deleteOutfitCategory, getOutfitCategories, getOutfitCategoryById, updateOutfitCategory } from "../controller/outfitCategoryController";


const outfitCategoryRouter = express.Router();

// endpoint for creating an OutfitCategory
outfitCategoryRouter.post("/createOutfitCategory", createOutfitCategory);

// endpoint for getting all OutfitCategories
outfitCategoryRouter.get("/getOutfitCategories", getOutfitCategories);

// endpoint for updating an OutfitCategory
outfitCategoryRouter.put("/:outfitCategoryId", updateOutfitCategory);

// endpoint for getting a single OutfitCategory by ID
outfitCategoryRouter.get("/:outfitCategoryId", getOutfitCategoryById);

// endpoint for creating an OutfitCategory
outfitCategoryRouter.post("/createOutfitCategory", createOutfitCategory);

// endpoint for getting all OutfitCategories
outfitCategoryRouter.get("/getOutfitCategories", getOutfitCategories);

// endpoint for updating an OutfitCategory
outfitCategoryRouter.put("/:outfitCategoryId", updateOutfitCategory);

// endpoint for getting a single OutfitCategory by ID
outfitCategoryRouter.get("/:outfitCategoryId", getOutfitCategoryById);

// endpoint for deleting an OutfitCategory
outfitCategoryRouter.delete("/:outfitCategoryId", deleteOutfitCategory);



export default outfitCategoryRouter;