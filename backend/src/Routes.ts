import express from "express";
import clothingRouter from "./routers/clothingRouter";
import authRouter from "./routers/authRouter";
import outfitRouter from "./routers/outfitRouter";
import outfitCategoryRouter from "./routers/outfitCategoryRouter";
import checkToken from "./middleware/authentication"

const router = express.Router();

//router.use("/users", userRouter)
router.use("/clothing-items",checkToken, clothingRouter)
router.use("/auth",checkToken, authRouter)
router.use('/outfit',checkToken ,outfitRouter)
router.use('/outfit-category',checkToken, outfitCategoryRouter)

export default router;

