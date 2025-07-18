import express from "express";
import { createOutfitCategory, deleteOutfitCategory, getOutfitCategories, getOutfitCategoryById, updateOutfitCategory } from "../controller/outfitCategoryController";


const outfitCategoryRouter = express.Router();

// endpoint for creating an OutfitCategory
/**
 * @openapi
 * /api1/outfit-category/createOutfitCategory:
 *   post:
 *     tags:
 *       - OutfitCategory
 *     summary: Create and save a new OutfitCategory to MongoDB
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OutfitCategoryRequest'
 *     responses:
 *       201:
 *         description: New OutfitCategory successfully created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: New OutfitCategory created
 *                 item:
 *                   $ref: '#/components/schemas/OutfitCategoryResponse'
 *       400:
 *         description: Missing required fields or invalid data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Missing required fields"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Internal server error"
 */
outfitCategoryRouter.post("/createOutfitCategory", createOutfitCategory);

// endpoint for getting all OutfitCategories
/**
 * @openapi
 * /api1/outfit-category/getOutfitCategories:
 *   get:
 *     tags:
 *       - OutfitCategory
 *     summary: Get all OutfitCategory entries from MongoDB
 *     responses:
 *       200:
 *         description: List of all outfit categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/OutfitCategoryResponse'
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Internal server error"
 */
outfitCategoryRouter.get("/getOutfitCategories", getOutfitCategories);

// endpoint for updating an OutfitCategory
/**
 * @openapi
 * /api1/outfit-category/{outfitCategoryId}:
 *   patch:
 *     tags:
 *       - OutfitCategory
 *     summary: Update an existing OutfitCategory by ID
 *     parameters:
 *       - in: path
 *         name: outfitCategoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the OutfitCategory
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OutfitCategoryUpdateRequest'
 *     responses:
 *       200:
 *         description: Successfully updated OutfitCategory
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 updatedItem:
 *                   $ref: '#/components/schemas/OutfitCategoryResponse'
 *       400:
 *         description: Invalid outfitCategoryId format, invalid update fields or no fields specified for updating
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid OutfitCategory ID"
 *       404:
 *         description: OutfitCategory not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "OutfitCategory not found"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Internal server error"
 */
outfitCategoryRouter.patch("/:outfitCategoryId", updateOutfitCategory);

// endpoint for getting a single OutfitCategory by ID
/**
 * @openapi
 * /api1/outfit-category/{outfitCategoryId}:
 *   get:
 *     tags:
 *       - OutfitCategory
 *     summary: Get a single OutfitCategory by ID
 *     parameters:
 *       - in: path
 *         name: outfitCategoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the OutfitCategory
 *     responses:
 *       200:
 *         description: Successfully retrieved the OutfitCategory
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/OutfitCategoryResponse'
 *       400:
 *         description: Invalid outfitCategoryId
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid OutfitCategory ID"
 *       404:
 *         description: OutfitCategory not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "OutfitCategory not found"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Internal server error"
 */
outfitCategoryRouter.get("/:outfitCategoryId", getOutfitCategoryById);

// endpoint for deleting an OutfitCategory
/**
 * @openapi
 * /api1/outfit-category/{outfitCategoryId}:
 *   delete:
 *     tags:
 *       - OutfitCategory
 *     summary: Delete an OutfitCategory by ID
 *     parameters:
 *       - in: path
 *         name: outfitCategoryId
 *         required: true
 *         schema:
 *           type: string
 *         description: MongoDB ObjectId of the OutfitCategory
 *     responses:
 *       200:
 *         description: Successfully deleted the OutfitCategory
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "OutfitCategory with name: Casual and ID: 6831daaf0555f95357cc68a4 successfully deleted"
 *                 deletedCategory:
 *                   $ref: '#/components/schemas/OutfitCategoryResponse'
 *       400:
 *         description: OutfitCategory still used in existing Outfits or invalid outfitCategoryId format
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Cannot delete this category: still used by outfits"
 *       404:
 *         description: OutfitCategory not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "OutfitCategory not found"
 *       500:
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Internal server error"
 */
outfitCategoryRouter.delete("/:outfitCategoryId", deleteOutfitCategory);



export default outfitCategoryRouter;