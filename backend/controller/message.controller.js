import asyncHandler from "express-async-handler";
import Message from "../models/messages.model.js"
import {io,getUserSocket} from "../index.js"

export const sentMessageController = asyncHandler(async (req, res) => {
    try {
        const { senderId, receiverId, message } = req.body;
        if (!senderId || !receiverId || !message) return res.status(400).json({ message: "Required all fields!" });
        const receiverSocket = getUserSocket(receiverId);
        // console.log(receiverSocket);
        if(receiverSocket)
        {
            io.to(receiverSocket).emit("receive-message",{message,createdAt : new Date(), senderId ,receiverId});
        }
        const newMessage = await Message.create({ senderId, receiverId, message });
        return res.status(200).json(newMessage);
    }
    catch (err) {
        return res.status(400).json({ message: err });
    }
});

export const getMessageController = asyncHandler(async (req, res) => {
    const { senderId, receiverId } = req.query;
    // console.log(senderId,receiverId);
    if (!senderId || !receiverId) {
        return res.status(400).json({ message: "All fields are required!" });
    }
    
    const messages = await Message.find({
        $or: [
            { senderId: senderId, receiverId: receiverId },
            { senderId: receiverId, receiverId: senderId }
        ]
    }).sort({ createdAt: 1 });
    
    return res.status(200).json(messages);
});

