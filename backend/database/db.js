import mongoose from "mongoose";

const connectDB = async () =>{
    try{
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Database is connected`);
    }
    catch(err){
        console.error('Error at connecting database',err);
    }
}

export default connectDB;
