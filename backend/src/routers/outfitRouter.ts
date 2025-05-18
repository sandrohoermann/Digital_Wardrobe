import express from "express";
import { getOutfitById } from "../controller/outfitController";



const outfitRouter = express.Router();


// endpoint for getting a single Outfit by Id
outfitRouter.get("/:outfitId", getOutfitById);

export default outfitRouter;