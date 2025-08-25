import mongoose, { Mongoose } from "mongoose";

const UserSchema = new mongoose.Schema({
        username:{
            type:String,
            unique:true
        },
        password:{
            type:String
        },
        friends : [
            {
                type : mongoose.Schema.Types.ObjectId,
                ref : 'User'
            },
        ]
    },
    {
        timestamps:true
    }
);

const User = mongoose.model("User",UserSchema);

export default User;