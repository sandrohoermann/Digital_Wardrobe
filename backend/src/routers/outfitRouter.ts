import express from "express";
import { getOutfits, getOutfitById, updateOutfit } from "../controller/outfitController";


const outfitRouter = express.Router();


// endpoint for getting all outfits
outfitRouter.get("/getOutfits", getOutfits);

// endpoint for getting a single Outfit by Id
outfitRouter.get("/:outfitId", getOutfitById);

// endpoint for updating an Outfit
outfitRouter.put("/:outfitId", updateOutfit);


export default outfitRouter;