import jwt from 'jsonwebtoken';

/**
 * Middleware to protect routes by verifying the JWT token from cookies.
 *
 * This function checks if a valid JWT exists in the user's cookies.
 * If the token is valid, the user's information (payload) is added to `req.user`.
 * If invalid or missing, it returns a 401 Unauthorized response.
 */
function checkToken(req: any, res: any, next: () => void) {
    // 1. Read the token from the cookie (assumes cookie-parser middleware is in use)
    const token = req.cookies?.token;

    // 2. If no token is present, user is not authenticated
    if (!token) {
        return res.status(401).send({ message: "No token provided!" });
    }

    // 3. Get secret key used to sign the token
    // NOTE: Use a default fallback only in dev; in production this must come from .env!
    const secret = process.env.JWT_SECRET || 'dein_geheimer_schluessel';

    /**
     * 4. Verify the token:
     * - `jwt.verify()` checks if the token is valid and not expired.
     * - If valid, the decoded payload (e.g., user ID) is available.
     * - If invalid (e.g., token expired or tampered), an error is returned.
     */
    jwt.verify(token, secret, (err: any, decoded: any) => {
        if (err) {
            // Token could not be verified → reject request
            return res.status(401).send({ message: "Session expired! Please log in again." });
        }

        // 5. Attach decoded payload to request object for later use (e.g., in protected routes)
        req.user = decoded;

        console.log(req.user); // For debugging: logs decoded token payload (usually contains user ID)

        // 6. Continue to the next middleware or route handler
        next();
    });
}

export default checkToken;
