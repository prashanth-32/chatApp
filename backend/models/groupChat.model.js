import mongoose from "mongoose";

const groupChatSchema = new mongoose.Schema({
    groupId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'Group',
    },
    message : {
        type : String,
        required : true,
    },
    sender : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
    }
},{
    timestamps : true,
});

export default mongoose.model("GroupChat",groupChatSchema);