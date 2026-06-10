const { default: User } = require("../models/userModel");
const userModel=require("../models/userModel");
const errorResponse=require("../utils/errorResponse.js")

const sendToken=(user, statusCode, res)=>{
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
        next(error)
    }
};


exports.loginController=async(req,res,next)=>{
    try{
        const {email, password}=req.body

        if(!email || !password){
            return next(new errorResponse('Please Provide email or password'))
        }

        const user=await userModel.findOne({email})
        if(!user){
            return next(new errorResponse("Invalid Credentials", 401))
        }

        const isMatch=await user.matchPassword(password);

        if(!isMatch){
            return next( new errorResponse("Invalid Credentials", 401))
        }

        sendToken(user, 200, res)

    }catch(error){
        console.log(error)
        next(error)

    }
}


exports.logoutController=async(req,res)=>{
    res.clearCookie("refresToken")
    return res.status(200).json({
        success:true,
        message:"Logout SuccessFully",
    })
}


