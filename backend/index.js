import express from "express";
import connectDB from "./database/db.js"
import { configDotenv } from "dotenv";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js"
import messageRouter from "./routes/messages.routes.js"
import groupRouter from "./routes/group.routes.js"
import { createServer } from "http"
import cors from "cors";
import { Server } from "socket.io";


configDotenv();
const app = express();
const PORT = process.env.PORT;

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}))
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.json("APP IS RUNNING....");
})

app.use('/api/user', authRouter);
app.use('/api/message', messageRouter);
app.use('/api/group', groupRouter);


const server = createServer(app);
export const io = new Server(server,{
    cors : {
        origin : "http://localhost:5173",
    }
});

const onlineUsers = {};

io.on("connection",(socket)=>{
    console.log("Connected id : ",socket.id);
    const userId = socket.handshake.query.userId;
    if(userId)
    onlineUsers[userId] = socket.id;
    socket.on("disconnect",()=>{
        console.log("disconnected id : ",socket.id);
        delete onlineUsers[userId];
    })
})

export const getUserSocket = (userId) => { 
    return onlineUsers[userId];
}


server.listen(PORT, () => {
    connectDB();
    console.log("Server started at PORT:", PORT);
});









