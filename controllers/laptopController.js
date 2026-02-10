const Laptop=require("../models/Laptops");
exports.getAlllaptops=async(req,res)=>{
    try{
        const laptops=await laptop.find();
        return res.status(200).json(laptops);
    }catch(err){
        return res.status(500).json({"message":"Internal side error"})
    }
}
