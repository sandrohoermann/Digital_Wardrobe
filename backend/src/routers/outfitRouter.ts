import express from "express";
import { getOutfits, getOutfitById } from "../controller/outfitController";


const outfitRouter = express.Router();


// endpoint for getting all outfits
outfitRouter.get("/getOutfits", getOutfits);

// endpoint for getting a single Outfit by Id
outfitRouter.get("/:outfitId", getOutfitById);


export default outfitRouter;