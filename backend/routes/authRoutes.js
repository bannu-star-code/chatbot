const express=require("express");
const { registerCOntroller, loginController, logoutController } = require("../controllers/authController");

const router=express.Router();

router.post("/register", registerCOntroller)
router.post("/login", loginController)
router.post("/logout", logoutController)

module.exports=router