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
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "top" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc688f", "6831daae0555f95357cc684c"]
 *         bottom:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "bottom" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6895"]
 *         onePiece:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "onePiece" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6886"]
 *         shoes:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "shoes" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc688c"]
 *         headwear:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "headwear" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6883"]
 *         tights:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "tights" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6889"]
 *         accessories:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "accessories" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6880", "6831daaf0555f95357cc6871"]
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
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "top" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc688f", "6831daae0555f95357cc684c"]
 *         bottom:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "bottom" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6895"]
 *         onePiece:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "onePiece" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6886"]
 *         shoes:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "shoes" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc688c"]
 *         headwear:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "headwear" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6883"]
 *         tights:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "tights" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6889"]
 *         accessories:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "accessories" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6880", "6831daaf0555f95357cc6871"]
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
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "top" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc688f", "6831daae0555f95357cc684c"]
 *         bottom:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "bottom" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6895"]
 *         onePiece:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "onePiece" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6886"]
 *         shoes:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "shoes" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc688c"]
 *         headwear:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "headwear" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6883"]
 *         tights:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "tights" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6889"]
 *         accessories:
 *           type: array
 *           description: Array of MongoDB ObjectIds referencing clothing items in the "accessories" category
 *           items:
 *             type: string
 *             format: ObjectId
 *           example: ["6831daaf0555f95357cc6880", "6831daaf0555f95357cc6871"]
 */