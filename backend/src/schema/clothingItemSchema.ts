/**
 * @openapi
 * components:
 *   schemas:
 *     ClothingItemRequest:
 *       type: object
 *       required:
 *         - scannerId
 *         - name
 *         - imagePath
 *         - category
 *         - size
 *         - color
 *       properties:
 *         scannerId:
 *           type: string
 *           description: Unique scanner identifier for the clothing item
 *           example: "934726105983"
 *         name:
 *           type: string
 *           example: "jeans_001"
 *         imagePath:
 *           type: string
 *           format: binary
 *           example: "uploads/1750855219970-jeans_001.jpg"
 *         inWardrobe:
 *           type: boolean
 *           example: true
 *         category:
 *           type: string
 *           enum: [top, bottom, onePiece, shoes, headwear, tights, accessories]
 *           example: "bottom"
 *         numWear:
 *           type: number
 *           example: 0
 *         size:
 *           type: string
 *           example: "M"
 *         color:
 *           type: string
 *           example: "grey"
 *         fav:
 *           type: boolean
 *           example: false
 * 
 *     ClothingItemResponse:
 *       type: object
 *       required:
 *         - _id
 *         - scannerId
 *         - name
 *         - imagePath
 *         - inWardrobe
 *         - category
 *         - numWear
 *         - size
 *         - color
 *         - fav
 *       properties:
 *         _id:
 *           type: string
 *           description: Unique identifier for the clothing item (MongoDB ObjectId)
 *           example: "6831daae0555f95357cc684f"
 *         scannerId:
 *           type: string
 *           description: Unique scanner identifier for the clothing item
 *           example: "934726105983"
 *         name:
 *           type: string
 *           example: "jeans_001"
 *         imagePath:
 *           type: string
 *           format: binary
 *           example: "uploads/1750855219970-jeans_001.jpg"
 *         inWardrobe:
 *           type: boolean
 *           example: true
 *         category:
 *           type: string
 *           enum: [top, bottom, onePiece, shoes, headwear, tights, accessories]
 *           example: "bottom"
 *         numWear:
 *           type: number
 *           example: 0
 *         size:
 *           type: string
 *           example: "M"
 *         color:
 *           type: string
 *           example: "grey"
 *         fav:
 *           type: boolean
 *           example: false
 * 
 *     ClothingItemUpdateRequest:
 *       type: object
 *       description: Any updateable fields for a ClothingItem.
 *       properties:
 *         name:
 *           type: string
 *           example: "jeans_001"
 *         imagePath:
 *           type: string
 *           format: binary
 *           example: "uploads/1750855219970-jeans_001.jpg"
 *         inWardrobe:
 *           type: boolean
 *           example: true
 *         category:
 *           type: string
 *           enum: [top, bottom, onePiece, shoes, headwear, tights, accessories]
 *           example: "bottom"
 *         numWear:
 *           type: number
 *           example: 0
 *         size:
 *           type: string
 *           example: "M"
 *         color:
 *           type: string
 *           example: "grey"
 *         fav:
 *           type: boolean
 *           example: false
 */