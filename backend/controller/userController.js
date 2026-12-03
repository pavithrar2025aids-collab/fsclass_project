const User=require("../models/user")
const getusers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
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
const getuserbyId=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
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
module.exports={getusers,getuserbyId}