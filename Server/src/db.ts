import mongoose from "mongoose";
import { config } from "./config";

export async function connectDB(uri: string = config.mongodbUri){
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");
}

export async function disconnectDB(){
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
}