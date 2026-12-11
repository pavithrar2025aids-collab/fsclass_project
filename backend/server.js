const express = require("express")
const cors= require("cors")
const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()
const authRoutes = require("./routes/authRoutes")
const userRoutes=require("./routes/userRoutes")
const taskRoutes = require("./routes/taskRoutes")
const teamRoutes = require("./routes/teamRoutes")
const projectRoutes = require("./routes/projectRoutes");
const errormiddleware=require("./middleware/Errorhandlingmiddleware")
const limiter=require("./middleware/ratelimitmiddleware")
const app =express()
app.use(cors())
const allowedorigins=[
     "http://localhost:5173",
     "https://fsclass-project-ltfm-git-main-pavithrar2025aids-collab.vercel.app"
]
const corsOptions={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true);
        }else{
            callback(new Error("Not allowed origin"))
        }
    },
    methods:["GET","POST","PUT","DELETE","PATCH"],
    allowedhead: ["Content-type","Authorization"]
}
app.use(cors(corsOptions))
app.use(express.json())

app.use(limiter)
app.use("/api/auth",authRoutes);
app.use("/api/user",limiter,userRoutes);
app.use("/api/tasks",taskRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/projects", projectRoutes);
app.use(errormiddleware)
app.listen(5000,()=>{
    console.log("server is running on portal 5000")
})
