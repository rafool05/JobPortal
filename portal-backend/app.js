import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import mongoose from 'mongoose'
import { router } from './routes/index.js';
const DB_URL = process.env.DB_URL
const app = new express();
app.use(cors({origin:'http://localhost:5173',credentials : true}))
app.use('/api/v1',router)
mongoose.connect(DB_URL)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB:', err);
    });
app.listen(3000, ()=>{console.log("Server is now running")})
