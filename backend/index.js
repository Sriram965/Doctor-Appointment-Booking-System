import express from "express";
import cors from 'cors'
import 'dotenv/config'
import { connectDB } from "./config/mongoDB.js";
import { connectCloudinary } from "./config/cloudinary.js";
import {adminRouter} from "./routes/adminRoute.js";
import { doctorRouter } from "./routes/doctorRoute.js";
import { userRouter } from "./routes/userRoute.js";


const app=express();
const port=process.env.PORT;

//common middlewares
app.use(express.json());
app.use(cors());
app.use(express.static("/assets/images"));
app.use(express.urlencoded({extended:false}));

//connecting with cloudinary, mongoDB
connectDB();
connectCloudinary();


//api endpoints
app.use("/api/admin",adminRouter);
app.use("/api/doctor",doctorRouter);
app.use("/api/user",userRouter);


app.get("/",(req,res)=>{
    res.send("Api is working");
})

app.listen(port,()=>{
    console.log(`server is running on port ${port}`)
})