import asyncHandler from "express-async-handler";
import User from "../models/user.model.js";
import { auth } from "../middleware/auth.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const salt = await bcrypt.genSalt(10);
const secret = process.env.secret;

export const registerController = asyncHandler(async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ message: "Missing fields" });
        const exists = await User.findOne({ username });
        if (exists) return res.status(409).json({ message: "User already exists" });

        const hash = await bcrypt.hash(password, salt);
        // console.log(hash);
        const user = await User.create({ username, password: hash });
        const token = jwt.sign({ id: user._id }, secret, { expiresIn: "1d" });
        res.cookie('token', token, { secure: true, sameSite: "none" });
        res.status(201).json({ message: "Registration success !", user : {username , id : user._id} });
    }
    catch (err) {
        res.status(400).json({ message: err });
    }
})

export const loginController = asyncHandler(async (req, res) => {
    try {
        const { username, password } = req.body;
        if (!username || !password) return res.status(400).json({ message: "All fields are required !" });
        const exists = await User.findOne({ username });
        if (!exists) return res.status(400).json({ message: "Invalid credentials!" });
        const valid = await bcrypt.compare(password, exists.password);
        if (!valid) return res.status(400).json({ message: "Invalid credentials" });
        const token = jwt.sign({ id: exists._id }, secret, { expiresIn: "1d" });
        res.cookie('token', token, { secure: true, sameSite: "none" });
        res.status(200).json({ message: 'Login successful!' , user : {username,id : exists._id}});
    }
    catch (err) {
        return res.send(400).json({ message: err });
    }
})

export const logoutController = asyncHandler(async (req, res) => {
    try {
        res.clearCookie('token', { secure: true, sameSite: "none" });
        res.status(200).json({ message: "Logout success!" });
    }
    catch (err) {
        console.log(err);
        res.status(400).json({ message: err });
    }
})
export const userInfoController = asyncHandler(async (req, res) => {
    try {
        const { id } = req.user;
        const user = await User.findOne({ _id: id }, { username: 1 });
        // console.log(user);
        return res.status(200).json({ id, username: user.username });
    }
    catch (err) {
        res.status(400).json({ message: "Invalid token" });
    }
})

export const getUsers = asyncHandler(async (req, res) => {
    const { id } = req.user;
    const users = await User.find({
        _id: { $ne: id }
    },
        {
            username: 1
        });
    return res.status(200).json(users);
})

export const getUserFriendsController = asyncHandler(async (req, res) => {
    const { id } = req.user;

    const user = await User.findById(id)
        .populate("friends", "username"); 

    return res.status(200).json(user.friends); 
});

export const addFriendController = asyncHandler(async (req, res) => {
    const { id } = req.user;
    const { otherId } = req.body;
    const users = await User.findOne({ _id: id });
    if (users && users.friends.includes(otherId)) return res.status(400).json({ message: 'User already exists in your friends' });
    users.friends.push(otherId);
    users.save();
    const otherUser = await User.findOne({_id : otherId});
    otherUser.friends.push(id);
    otherUser.save();
    return res.status(200).json({ users, message: 'Success!' });
})