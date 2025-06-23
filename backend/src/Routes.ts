import express from "express";
import clothingRouter from "./routers/clothingRouter";
import authRouter from "./routers/authRouter";
import outfitRouter from "./routers/outfitRouter";
import outfitCategoryRouter from "./routers/outfitCategoryRouter";
//import checkToken from "./middleware/authentication"

const router = express.Router();

//router.use("/users", userRouter)
router.use("/clothing-items", clothingRouter)
router.use("/auth", authRouter)
router.use('/outfit', outfitRouter)
router.use('/outfit-category', outfitCategoryRouter)

export default router;

