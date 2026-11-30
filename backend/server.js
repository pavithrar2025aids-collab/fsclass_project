const express = require("express")
const cors= require("cors")

const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const app =express()
app.use(cors())
app.use(express.json())
app.get("/api/get",(req,res)=>{
res.status(200).json({
    success: true,
    message: "ok success"
  })
})
app.listen(5000,()=>{
    console.log("server is running on portal 5000")
})
