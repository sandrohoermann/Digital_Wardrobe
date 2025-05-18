import express from "express";
import { getOutfits } from "../controller/outfitController";




const outfitRouter = express.Router();


outfitRouter.get("/getOutfits", getOutfits)

export default outfitRouter;