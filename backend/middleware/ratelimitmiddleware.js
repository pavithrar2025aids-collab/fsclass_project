const ratelimit=require ("express-rate-limit");
const limiter = ratelimit({
    windowMs: 1*60*1000,
    limit:1000,
    message:{
        success:false,
        message:"to many requests,try after sometime"
    },
    standardHeaders:"draft-8",
    legacyHeaders:false
})
module.exports= limiter;