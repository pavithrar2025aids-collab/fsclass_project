const User=require("../models/user")
const getusers=async(req,res)=>{
    try{
        const users=await User.find().select("-password")
        res.status(200).json({
            success:true,
            message:"data fetched sucessfully",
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
const updateuserprofile = async(req,res,next) => {
try{
    const{id,name, email, age } = req.body;
    const update = {}
    if(id === undefined){
        return res.status(400).json({
            success : false,
            message :"Need ID to update"
     })
}
    if(name!==undefined) update.name=name;
    if(email!==undefined) update.name=name;
    if(age!==undefined) update.name=name;
    if(Object.keys(update).length===0){
        return res.status(400).json({
            success:true,
            message :"No valid field provided for update || no new data to update"
    })
}
    const updateduser = await User.findByIdAndUpdate(
        id,
        update,
        {
            new : true,
            runValidators : true
        }).select("-password")
        if(!updateduser){
            return res.status(404).json({
            success :false,
            message:"No user id found"
        })
    }
        res.status(200).json({
            success : true,
            message:"data updated",
            data:updateduser
        })
    }catch(error){
        next(error)
    }
}
module.exports = {getusers , getuserbyId,updateuserprofile}
