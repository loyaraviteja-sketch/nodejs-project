const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const Laptops = require("./models/Laptops");
const authMidilleware = require("./midilleware/authMidileware");
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api",[authMidilleware],require("./routes/laptopRoutes"))
mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Connection Success");
    app.listen(process.env.PORT,'0.0.0.0',()=>{
        console.log("Server Started");
    })
}).catch((err)=>console.log("Connection Failed"));