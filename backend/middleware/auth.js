import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import { configDotenv } from "dotenv";


configDotenv();
const secret = process.env.secret;

export const auth = async (req,res,next) =>{
    try{
        const token = req.cookies.token;
        if(!token) return res.status(400).json({message : "No token found"});
        const decoded = jwt.verify(token,secret);
        req.user = decoded;
        next();
    }
    catch(err){
        return res.status(401).json({message : "Invalid token"});
    }
};