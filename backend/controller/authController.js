const User = require("../models/user")
const bcrypt = require("bcrypt")
const jwt=require("jsonwebtoken")
const loginUser = async(req,res,next)=>{
try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user){
    return res.status(400).json({
        success:false,
        message:"user does not Exist"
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
    }
)
    console.log(token)

   return res.status(200).json({
        success:true,
        message:"Login Successfull",
        token:token,
        user:({
            id:user._id,
            name:user.name,
            email:user.email,
            age:user.age
        })
    });
    }catch(error){
        next(error)
    }
};
const registerUser = async(req, res,next) =>{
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
                
            });
        }
        const hashedpassword = await bcrypt.hash(password, 10)
        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        });
        await data.save()
        res.status(200).json({
            success:true,
            message:"data stored Successfully"  
        })
    }catch(error){
        if(error.message==="ValidationError"){
            res.status(400).json({
               success:false,
               message:error.message
        });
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

module.exports = {registerUser, loginUser}