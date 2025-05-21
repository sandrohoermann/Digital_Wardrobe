import express from "express";
import {createOutfit, deleteOutfit, getOutfits, getOutfitById, updateOutfit } from "../controller/outfitController";




const outfitRouter = express.Router();


outfitRouter.post("/createOutfit", createOutfit)
// endpoint for getting all outfits
outfitRouter.get("/getOutfits", getOutfits);

// endpoint for getting a single Outfit by Id
outfitRouter.get("/:outfitId", getOutfitById);

// endpoint for updating an Outfit
outfitRouter.put("/:outfitId", updateOutfit);

outfitRouter.delete("/:outfitId", deleteOutfit);


export default outfitRouter;