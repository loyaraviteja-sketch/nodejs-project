const {getAlllaptops}=require("../controllers/laptopController")
const express=require("express")
const router=express.Router()
router.get("/laptops",getAlllaptops)
module.exports=router;