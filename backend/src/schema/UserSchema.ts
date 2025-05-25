/**
 * @openapi
 * components:
 *   schemas:
 *     UserRequest:
 *       type: object
 *       required:
 *         - name
 *         - email
 *         - password
 *       properties:
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         password:
 *           type: string
 *
 *     UserResponse:
 *       type: object
 *       required:
 *         - _id         
 *         - name
 *         - email
 *         - password
 *       properties:
 *         _id:
 *           type: string
 *           description: Unique identifier for the user (MongoDB ObjectId)
 *         name:
 *           type: string
 *         email:
 *           type: string
 *         password:
 *           type: string
 */