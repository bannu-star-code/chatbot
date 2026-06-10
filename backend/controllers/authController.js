const { default: User } = require("../models/userModel");
const userMode=require("../models/userModel");
const errorResponse=require("../utils/errorResponse.js")

exports.sendToken=(user, statusCode, res)=>{
    const token=user.getSignedTOKEN(res);
    res.status(statusCode).json({
        success:true,
        token,
    });
};

exports.registerCOntroller= async (req, res, next)=>{
    try{
        const {username, email, password}=req.body

        const existingEmail=await userModel.findOne({email})

        if(existingEmail){
            return next(new errorResponse("Email is already register", 500))
        }

        const user=await userModel.create({username, email,password});
        sendToken(user, 201, res)
    } catch(error){
        console.log(error)
        next(err0r)
    }

}


