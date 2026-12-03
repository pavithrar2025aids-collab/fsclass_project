const User = require("../models/user")
 const brcypt = require("bcrypt")
 const jwt=require("jsonwebtoken")
 const registerUser = async(req, res) =>{
     try{
         const { name, email, password, age} = req.body
 
         if(!name || !email || !password || !age){
             return res.status(400).json({
                 success: false,
                 message: "all fields are required"
             })
         }
 
         const existinguser = await User.findOne({email})
         console.log(existinguser)
         if(existinguser){
             return res.status(409).json({
                 success: false,
                 message: "user already exists",
                 data: email
             })
         }
         const hasedpassword = await brcypt.hash(password, 10)
         const data = new User({
          name,
          email,
          password: hasedpassword,
          age
 })
 
         
 
         await data.save()
         res.status(200).json({
             success: true,
             message: "Data stored successfully",
             data: data
         })
 
     }catch(error){
          if(error.name === "validationError"){
             return res.status(409).json({
             success: false,
             message: "Validation error"
             })
         }
         if(error.code === 11000){
            return res.status(409).json({
                 success: false,
                 message: "Email exists already"
             })
         }
 
        next(error)
     }
 }
 
 const loginUser = async(req,res) => {
     try{
         const {email, password} = req.body;
 
     const user = await User.findOne({email})
     if(!user){
         return res.status(400).json({
             success: false,
             message: "no user id found"
         })
     }
     const validpassword = await brcypt.compare(password, user.password)
       if(!validpassword){
             return res.status(400).json({
                 success: false,
                 message: "password is wrong"
             })
         }
     const token =jwt.sign({
         id:user._id,
         role:user.role
     },process.env.JWT_SECRET,{
         expiresIn:process.env.JWT_EXPIRES
     })
     console.log(token)
 
     res.status(200).json({
         success: true,
         token:token,
         message: "login success",
         user: {
             id: user._id,
             name: user.name,
             password: user.password,
             email: user.email,
             age: user.age
         }
     })
     } catch(error){
        next(error)
     }
 }
  const getusers = async(req, res)=>{
         try{
             const users = await User.find().select("-password")
             res.status(200).json({
                 success: true,
                 message: "data fetched",
                 data: users
             })
 
         }catch(error){
             res.status(500).json({
                 success: false,
                 message: error.message
             })
         }
     }
 
 
 module.exports = {registerUser, loginUser,getusers}