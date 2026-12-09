const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt=require("jsonwebtoken")
const loginUser = async(req,res,next)=>{
try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user){
    console.log("return")
    return res.status(400).json({
        success:false,
        message:"No email Exsit"
    });
}
const validpassword = await bcrypt.compare(password,user.password)
    if(!validpassword){
        return res.status(400).json({
            success:false,
            message:"Password Incorrect"
        })
    }
const token =jwt.sign({
   
        id:user._id,
        role:user.role
    },
    process.env.JWT_SECRET,{
        expiresIn: process.env.JWT_EXPIRES
    })
    console.log(token)

    res.status(200).json({
        success:true,
        message:"Login Successfull",
        token:token,
        user:{
            id:user._id,
            name:user.name,
            email:user.email,
            password:user.password,
            age:user.age
        }
    })
    }catch(error){
        next(error)
    }
}
const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body
        
       // if(!name || !email || !password || !age){
         //   return res.status(400).json({
          //      success:false,
            //    message:"Every feild required"
           // })
       // }
        const existinguser=await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"User already exist"
            })
        }
        const hashedpassword = await bcrypt.hash(password, 10)
        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        })
        await data.save()
        res.status(200).json({
            success:true,
            message:"Login Successfull"
            
        })
    }catch(error){
        if(error.message==="validation error"){
            res.status(409).json({
               success:false,
               message:error.message
        })
    }
    if(error.code===11000){
        res.status(409).json({
        success:false,
        message:"email already exist"
    })
}
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error.message
        })
    }
}
const getusers=async(req,res)=>{
    try{
        const users =await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
const getuserbyId = async (req, res) => {
    try {
        const user = await User.findById(req.user.id) .select("-password")
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {registerUser, loginUser,getusers,getuserbyId}