import asyncHandler from "express-async-handler";
import Group from "../models/group.model.js";
import groupChatModel from "../models/groupChat.model.js";

export const createGroupController = asyncHandler(async (req, res) => {
    const { name } = req.body;
    const { id } = req.user;
    const createdBy = id;
    if (!name || !createdBy) return res.status(400).json({ message: "All fields are required!" });
    const newGroup = await Group.create({ name, members: [createdBy], createdBy });
    return res.status(201).json({ message: "Sucessfully created a group" });
});

export const addMemberController = asyncHandler(async (req, res) => {
    const { groupId, adminId, userId } = req.body;
    if (!groupId || !adminId || !userId) return res.status(400).json({ message: "All fields are required!" });
    const grp = await Group.findOne({ _id: groupId });
    if (!grp) return res.status(400).json({ message: "No group exist or Invalid group id" });
    // console.log(grp.createdBy,adminId);
    if (grp.createdBy.toString() !== adminId) return res.status(409).json({ message: "Only admins can add members.." });
    const exists = await Group.findOne({
        _id: groupId,
        members: userId
    });
    if (exists) return res.status(400).json({ message: "User already exists" });
    grp.members.push(userId);
    grp.save();
    return res.status(200).json({ message: "Success!" })
})

export const removeMemberController = asyncHandler(async (req, res) => {
    const { groupId, adminId, userId } = req.body;
    if (!groupId || !adminId || !userId) return res.status(400).json({ message: "All fields are required!" });
    const grp = await Group.findOne({ _id: groupId });
    if (!grp) return res.status(400).json({ message: "No group exist or Invalid group id" });
    if (grp.createdBy.toString() !== adminId) return res.status(409).json({ message: "Only admins can remove members.." });
    const exists = await Group.findOne({
        _id: groupId,
        members: userId
    });
    if (!exists) return res.status(400).json({ message: "No user already exists" });
    await Group.findByIdAndUpdate(
        groupId,
        { $pull: { members: userId } },
        { new: true }
    );
    return res.status(200).json({ message: "Success!" })
})

export const groupMessage = asyncHandler(async (req, res) => {
    const { groupId, message } = req.body;
    const { id } = req.user;
    if (!groupId || !message || !id) return res.status(400).json({ message: "All fields are required!" });
    const grp = await Group.findOne({_id : groupId});
    if(!grp) return res.status(400).json({message : "No such group exists!"});
    const newMessage = await groupChatModel.create({groupId,message, sender : id});
    newMessage.save();
    return res.status(200).json({message : "Sent successfully"});
});