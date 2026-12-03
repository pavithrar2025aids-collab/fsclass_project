const User = require("../models/user")
const bcrypt= require("bcrypt")
const jwt=require("jsonwebtoken")
const dotenv = require("dotenv")
dotenv.config()
const loginUser = async(req, res) =>{
    try{
        const { email, password} = req.body;
        const user=await User.findOne({email});
        if(!email){
            return res.status(400).json({
                success:false,
                message: "No email exist"
            });
        }
      
 const validpassword = await bcrypt.compare(password, user.password)
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password Incorrect,invalid password"
            });
        }

        const token=jwt.sign({
            id:user._id,
            role:"user"
        },
    process.env.JWT_SECRET,{
        expiresIn:process.env.JWT_EXPIRES
    })
    console.log(token)
            return res.status(200).json({
                success: true,
                message: "Login successfull",
                token: token,
               
                user:({
                   id:user.id,
                   name:user.name,
                   email: user.email,
                   password: user.password,
                   age:user.age
               })
            });
        }
        catch(error){
            console.log(error);
            res.status(500).json({
                success: false,
                message: "Login failed"
            });
        }
    }
    const registerUser = async(req, res) =>{
    try{
        const { name, email, password, age} = req.body
        
       /* if(!name || !email || !password || !age){
            return res.status(400).json({
                success:false,
                message:"Every field required"
            })
        } */
        const existinguser=await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"User already exist",
            })
        }
        const hashedpassword=await bcrypt.hash(password,10)
        const data = new User({
            name,
            email,
            password: hashedpassword,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
        });

    }
    catch(error){
         if(error.name === "ValidationError"){
            res.status(400).json({
            success: false,
            message: error.message
        })
    }
       if(error.code === 11000){
          return  res.status(409).json({
                success: false,
                message: "Email exists already"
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
         return res.status(200).json({
            success:true,
            message:"data fetched",
            data:users
        })
    }catch(error){
       return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}
module.exports = { registerUser, loginUser, getusers };