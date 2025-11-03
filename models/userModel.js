const mongoose = require("mongoose")


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {

        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minLength: 8,
        select:false
    },
    gender: {
        type: String,
        enum: ["male", "female"] 
    },
    age: {
        type: Number

    },

    role:{
        type: String,
        enum:["user", "admin"],
        default: "user"
    },

    isVerified:{
        type:Boolean,
        default:false
    },
    plan:{
        type: String,
        enum:["free", "basic", "pro", "pro-plus"],
        default: "free"
    },
    isSubscribed:{
        type:Boolean,
        default:false
    },
    verificationToken:{
        type: String,
        default: null
    },
    verificationExp:{
        type:Date,
        default:null
    }


})

const userModel = mongoose.model("users", userSchema)
module.exports = userModel