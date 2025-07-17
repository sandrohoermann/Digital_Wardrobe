import express from "express";
import {createOutfit, deleteOutfit, getOutfits, getOutfitById, updateOutfit } from "../controller/outfitController";


const outfitRouter = express.Router();

// endpoint for creating an Outfit
/**
 * @openapi
 * /api1/outfit/createOutfit:
 *   post:
 *     summary: Create and save a new Outfit to MongoDB
 *     tags:
 *       - Outfit
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OutfitRequest'
 *     responses:
 *       201:
 *         description: New Outfit successfully created, returning Outfit including its populated fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "New outfit"
 *                 item:
 *                   $ref: '#/components/schemas/OutfitResponse'
 *       400:
 *         description: Validation Error (Invalid input, Disallowed fields in update request, Invalid ObjectIDs, Duplicate ClothingItem IDs, ClothingItem added to invalid category)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Missing required fields: 'name' and/or 'outfitCategory'"
 *       404:
 *         description: Not Found Error (OutfitCategory, ClothingItems not in database)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "outfitCategory not found in database"
 *       409:
 *         description: Conflict Error (Outfit name already exists)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Outfit name already exists"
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
outfitRouter.post("/createOutfit", createOutfit);

// endpoint for getting all outfits
/**
 * @openapi
 * /api1/outfit/getOutfits:
 *   get:
 *     summary: Get all Outfit entries from MongoDB
 *     tags:
 *       - Outfit
 *     responses:
 *       200:
 *         description: A list of all outfits, including their populated fields
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/OutfitResponse'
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
outfitRouter.get("/getOutfits", getOutfits);

// endpoint for updating an Outfit
/**
 * @openapi
 * /api1/outfit/{outfitId}:
 *   patch:
 *     summary: Update an existing outfit by ID
 *     tags:
 *       - Outfit
 *     parameters:
 *       - in: path
 *         name: outfitId
 *         schema:
 *           type: string
 *           format: ObjectId
 *         required: true
 *         description: MongoDB ObjectId of the Outfit to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/OutfitUpdateRequest'
 *     responses:
 *       200:
 *         description: Successfully updated Outfit, returning Outfit including its populated fields
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 updatedOutfit:
 *                   $ref: '#/components/schemas/OutfitResponse'
 *       400:
 *         description: Validation Error (Invalid input, Disallowed fields in update request, Invalid ObjectIDs, Duplicate ClothingItem IDs, ClothingItem added to invalid category)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid Outfit ObjectID format"
 *       404:
 *         description: Not Found Error (Outfit, OutfitCategory, ClothingItems not in database)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Outfit not found"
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
outfitRouter.patch("/:outfitId", updateOutfit);

// endpoint for getting a single Outfit by Id
/**
 * @openapi
 * /api1/outfit/{outfitId}:
 *   get:
 *     summary: Get a single Outfit by ID
 *     tags:
 *       - Outfit
 *     parameters:
 *       - in: path
 *         name: outfitId
 *         schema:
 *           type: string
 *           format: ObjectId
 *         required: true
 *         description: MongoDB ObjectId of the Outfit
 *     responses:
 *       200:
 *         description: Successfully retrieved the Outfit
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/OutfitResponse'
 *       400:
 *         description: Invalid outfitId format
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid Outfit ID format"
 *       404:
 *         description: Outfit not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Outfit not found"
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
outfitRouter.get("/:outfitId", getOutfitById);

// endpoint for deleting an Outfit by Id
/**
 * @openapi
 * /api1/outfit/{outfitId}:
 *   delete:
 *     summary: Delete an Outfit by ID
 *     tags:
 *       - Outfit
 *     parameters:
 *       - in: path
 *         name: outfitId
 *         schema:
 *           type: string
 *           format: ObjectId
 *         required: true
 *         description: MongoDB ObjectId of the Outfit
 *     responses:
 *       200:
 *         description: Successfully deleted the Outfit
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Outfit with id: 6831f67633bba305647356b3 and name: Green Party Look deleted successfully"
 *       400:
 *         description: Invalid outfitId format
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 error:
 *                   type: string
 *                   example: "Invalid Outfit ID"
 *       404:
 *         description: Outfit not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Outfit not found! Aborting deleting process"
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
outfitRouter.delete("/:outfitId", deleteOutfit);


export default outfitRouter;