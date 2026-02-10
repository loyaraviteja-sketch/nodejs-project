const mongoose=require("mongoose");
const laptopSchema = new mongoose.Schema({
    pid:{type:String,required:true},
    pname:{type:String,required:true},
    pcost:{type:Number,required:true},
    pimage:{type:String,required:true},
    pqty:{type:Number,required:true}
})
module.exports=mongoose.model("Laptops",laptopSchema);