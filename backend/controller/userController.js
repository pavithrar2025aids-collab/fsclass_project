const User = require("../models/user")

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
        if(!password){
             return res.status(400).json({
                success:false,
                message: "Incorrect password"
            });
        }
            return res.status(200).json({
                success: true,
                message: "Login successfull",
                user:({
                   id:user.id,
                   name:user.name,
                   email: user.email,
                   password: user.password,
                   age:user.age
               })
            })
        }
        catch(error){
            console.log(response.data.user)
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
                message:"User already exist"
            })
        }
        const data = new User({
            name,
            email,
            password,
            age
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }
    catch(error){
         if(error.message === validationError){
            res.status(409).json({
            success: false,
            message: error.message
        })
    }
       if(error.code === 11000){
            res.status(409).json({
                success: false,
                message: "Email exists already"
            })
    }
     res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}

module.exports = { registerUser, loginUser };