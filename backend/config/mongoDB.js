import mongoose from "mongoose";

export async function connectDB(){
    mongoose.connection.on("connected",()=>console.log("db connected"));
    await mongoose.connect(`${process.env.MONGODB_URL}Prescripto`);
}