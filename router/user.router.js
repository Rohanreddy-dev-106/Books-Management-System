import express from "express";
import UserController from "../controllers/users.controler.js";
import jwtAuth from "../middlewares/jwt.auth.js";

const userRouts=express.Router();

const controller=new UserController();

userRouts.post("/signup",(req,res,next)=>{
    controller.registerUser(req,res,next);
})

userRouts.post("/login",(req,res,next)=>{
    controller.loginUser(req,res,next);
})

userRouts.delete("/logout",(req,res,next)=>{
    controller.logoutUser(req,res,next);
})



userRouts.put("/resetpass",jwtAuth,(req,res,next)=>{
    controller.resetPassword(req,res,next);
})


export default userRouts;