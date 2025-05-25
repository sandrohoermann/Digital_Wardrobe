/**
 * @openapi
 * components:
 *   schemas:
 *     OutfitCategoryRequest:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the outfit category
 *           example: "Casual"
 *         description:
 *           type: string
 *           description: Optional description of the category
 *           example: "Comfortable for daily wear."
 *         dateCreated:
 *           type: string
 *           format: date
 *           example: '2023-11-01'
 *
 *     OutfitCategoryResponse:
 *       type: object
 *       required:
 *         - _id
 *         - name
 *         - dateCreated
 *       properties:
 *         _id:
 *           type: string
 *           description: Unique identifier for the outfit category (MongoDB ObjectId)
 *           example: "6831daaf0555f95357cc68a4"
 *         name:
 *           type: string
 *           description: Name of the outfit category
 *           example: "Casual"
 *         description:
 *           type: string
 *           description: Optional description of the category
 *           example: "Comfortable for daily wear."
 *         dateCreated:
 *           type: string
 *           format: date
 *           example: '2023-11-01'
 *       
 *     OutfitCategoryUpdateRequest:
 *       type: object
 *       description: Any updateable fields for an OutfitCategory.
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the outfit category
 *           example: "Casual"
 *         description:
 *           type: string
 *           description: Optional description of the category
 *           example: "Comfortable for daily wear."
 */