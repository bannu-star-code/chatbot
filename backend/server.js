const path = require("path");
const express=require("express");
const morgan=require("morgan");
const cors=require("cors");
const bodyParser=require("body-parser");
const colors=require("colors");
const dotenv = require("dotenv");
const connectDB=require("./config/db.js");

//routes path
const authRoutes = require("./routes/authRoutes");


dotenv.config({ path: path.join(__dirname, ".env") });

connectDB()

const app=express();


app.use(cors());
app.use(express.json());
app.use(bodyParser.urlencoded({extended:true}));
app.use(morgan("dev"));



app.get("/",(req,res)=>{
    res.send(`Hello from the backend ${process.env.DEV_MODE}`)
}) 


//API routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/", require("./routes/openaiRoutes"));

app.listen(8080,()=>{
    console.log(`server is running on port 8080 ${process.env.DEV_MODE}`.bgGreen.white);
})

