const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const Laptops = require("./models/Laptop");
// const Mobiles = require("./models/Mobile");
// const Watches = require("./models/Watch");
const authMidilleware = require("./midilleware/authMiddleware");
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api",[authMidilleware],require("./routes/laptopRoutes"))
app.use("/api",[authMidilleware],require("./routes/mobileRoutes"))
app.use("/api",[authMidilleware],require("./routes/watchRoutes"))
mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Connection Success");
    app.listen(process.env.PORT,'0.0.0.0',()=>{
        console.log("Server Started");
    })
}).catch((err)=>console.log("Connection Failed"));