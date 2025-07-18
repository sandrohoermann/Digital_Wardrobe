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
 *           example: "John Doe"
 *         email:
 *           type: string
 *           format: email
 *           example: "john.doe@example.com"
 *         password:
 *           type: string
 *           format: password
 *           example: "SecurePassword123!"
 *
 *     LoginRequest:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: "john.doe@example.com"
 *         password:
 *           type: string
 *           format: password
 *           example: "SecurePassword123!"
 *
 *     UserResponse:
 *       type: object
 *       required:
 *         - _id         
 *         - name
 *         - email
 *       properties:
 *         _id:
 *           type: string
 *           description: Unique identifier for the user (MongoDB ObjectId)
 *           example: "6831daae0555f95357cc684f"
 *         name:
 *           type: string
 *           example: "John Doe"
 *         email:
 *           type: string
 *           format: email
 *           example: "john.doe@example.com"
 */