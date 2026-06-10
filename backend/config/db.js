const mongoose=require("mongoose");

const connectDB=async()=>{
    try{
        const uri = process.env.MONGO_URI;
        if (!uri) {
            throw new Error("MONGO_URI is not defined in environment variables");
        }
        await mongoose.connect(uri)
        console.log("Connected to MongoDB".bgGreen.white)
    } catch(error){
        console.log("Error in connecting to database", error.message)
    }
}

module.exports=connectDB;