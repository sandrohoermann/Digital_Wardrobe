import jwt from 'jsonwebtoken';

function checkToken(req: any, res: any, next: () => void) {

    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).send({ message: "No token provided!" });
    }

    const secret = process.env.JWT_SECRET || 'dein_geheimer_schluessel';

    jwt.verify(token, secret, (err: any, decoded: any) => {
        if (err) {
            return res.status(401).send({ message: "Session expired! Please log in again." });
        }

        req.user = decoded;

        console.log(req.user)

        next();
    });
}

export default checkToken