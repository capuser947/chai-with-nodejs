import 'dotenv/config'
import mongoose from "mongoose";

export const connectDb = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI,{dbName:"todoApp"})

    } catch (error) {
        console.log(error)
    }
}
