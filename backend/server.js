const express = require("express")
const cors= require("cors")
const connectDB=require("./config/db")
const dotenv=require("dotenv")

const userRoutes=require("./routes/userRoutes")


dotenv.config()
connectDB()
const app =express()
app.use(cors())
app.use(express.json())
app.use("/api/user",userRoutes)
app.use("/api/admin",userRoutes)
app.listen(5000,()=>{
    console.log("server is running on portal 5000")
})
