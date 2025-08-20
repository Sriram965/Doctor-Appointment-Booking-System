import express from "express";
import cors from 'cors'
import 'dotenv/config'
import { connectDB } from "./config/mongodb.js";
import { connectCloudinary } from "./config/cloudinary.js";


const app=express();
const port=process.env.PORT;

app.use(express.json());
app.use(cors());
connectDB();
connectCloudinary();


app.get("/",(req,res)=>{
    res.send("Api is working");
})

app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})