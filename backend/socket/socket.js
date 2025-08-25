import { Server } from "socket.io";

export const initSocket = (httpServer,origin) => {
    const io = new Server(httpServer,{
        cors : {
            origin,
            methods : ["GET","POST"]
        } 
    });
    return io;
}