import express from "express";
import { deleteOutfitCategory } from "../controller/outfitCategoryController";


const outfitCategoryRouter = express.Router();


// endpoint for deleting an OutfitCategory
outfitCategoryRouter.delete("/:outfitCategory", deleteOutfitCategory);


export default outfitCategoryRouter;