const express=require("express")
const router=express.Router();
const {getusers,getuserbyId}=require("../controller/userController")
const authmiddleware = require("../middleware/authmiddleware");
const authorizedrole=require("../middleware/rolemiddleware");
router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getusers
);
router.get("/getuserbyId",
    authmiddleware,
    getuserbyId
)
module.exports = router;