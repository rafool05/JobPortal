import jwt from 'jsonwebtoken'
import 'dotenv/config'
import cookieParser from 'cookie-parser'
export const JWT_SECRET = process.env.JWT_SECRET
export const auth = (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded.user; // Attach user info (_id, email, role) to req
        next();
    } catch (err) {
        res.status(401).json({ message: "Invalid token" });
    }
};