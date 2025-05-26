/**
 * @openapi
 * components:
 *   schemas:
 *     OutfitRequest:
 *       type: object
 *       required:
 *         - name
 *         - outfitCategory
 *       properties:
 *         name:
 *           type: string
 *           example: "Casual Layers"
 *         fav:
 *           type: boolean
 *           example: false
 *         outfitCategory:
 *           type: string
 *           format: MongoDB ObjectId
 *           description: MongoDB ObjectId referencing an OutfitCategory
 *           example: "6831daaf0555f95357cc68a4"
 *         top:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc688f", "6831daae0555f95357cc684c"]
 *         bottom:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6895"]
 *         onePiece:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         shoes:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         headwear:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         tights:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         accessories:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 * 
 *     OutfitResponse:
 *       type: object
 *       required:
 *         - _id
 *         - name
 *         - fav
 *         - outfitCategory
 *         - top
 *         - bottom
 *         - onePiece
 *         - shoes
 *         - headwear
 *         - tights
 *         - accessories
 *       properties:
 *         _id:
 *           type: string
 *           description: Unique identifier for the outfit (MongoDB ObjectId)
 *           example: "6650a9d824edcf78586a7d13"
 *         name:
 *           type: string
 *           example: "Casual Layers"
 *         fav:
 *           type: boolean
 *           example: false
 *         outfitCategory:
 *           type: string
 *           format: MongoDB ObjectId
 *           description: MongoDB ObjectId referencing an OutfitCategory
 *           example: "6831daaf0555f95357cc68a4"
 *         top:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc688f", "6831daae0555f95357cc684c"]
 *         bottom:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6895"]
 *         onePiece:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         shoes:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         headwear:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         tights:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         accessories:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 * 
 *     OutfitUpdateRequest:
 *       type: object
 *       description: Any updateable fields for an Outfit.
 *       properties:
 *         name:
 *           type: string
 *           example: "Casual Layers"
 *         fav:
 *           type: boolean
 *           example: false
 *         outfitCategory:
 *           type: string
 *           format: MongoDB ObjectId
 *           description: MongoDB ObjectId referencing an OutfitCategory
 *           example: "6831daaf0555f95357cc68a4"
 *         top:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc688f", "6831daae0555f95357cc684c"]
 *         bottom:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6895"]
 *         onePiece:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         shoes:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         headwear:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         tights:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 *         accessories:
 *           type: array
 *           items:
 *             type: string
 *             format: ObjectId
 */