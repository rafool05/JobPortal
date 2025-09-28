import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { JWT_SECRET } from '../middleware/auth.js';
import {User} from ".././db/model.js"
import { auth } from '../middleware/auth.js';
import cookieParser from 'cookie-parser';
const router = express.Router();

router.use(express.json());
router.use(cors({origin:'http://localhost:5173',credentials : true}))
router.use(cookieParser())
router.post("/signin", async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    try {
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        // Include `_id` in the JWT payload
        const token = jwt.sign(
            { user: { _id: user._id, email: user.email, role: user.role } },
            JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.cookie('token', token,);
        res.status(200).json({ message: "Signin successful" });
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error" });
    }
});

router.post("/signup", async (req, res) => {
    const { email, password, firstName, lastName, phone, role } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }
    try {
        await User.create({
            email,
            passwordHash: await bcrypt.hash(password, 10),
            firstName,
            lastName,
            phone,  
            role
        });
        res.json({
            message: "User Successfully Created"
        });
    } catch (err) {
        res.status(409).json({
            message: "User Already Exists"
        });
    }
});

router.get("/userInfo", auth, async (req, res) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await User.findById(decoded.user._id).select("-passwordHash");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ message: "Internal Server Error" });
    }
});
export {router}