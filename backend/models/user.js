const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required:[true,"Name is required"],
        minlength:[3,"Name should be atleast 3 characters"]
    },
    email:{
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true 
    },
    password: {
         type: String,
        required: [true, "Password is required"],
        minlength: [8, "Password must have 8 char"]
    },
    age:  {
        type: Number,
        required: [true, "Age is required"],
        min: 18
    },
     role:{
        type:String,
        default:"user"
    },
     profilePhotoKey:{
        type: String,
        default: null
    }
})

module.exports = mongoose.model("User", userSchema);