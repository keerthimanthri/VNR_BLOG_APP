const exp=require('express')
const AdminApp=exp.Router()
const createUserOrAuthor=require('./createUserOrAuthor')
const expressAsyncHandler = require('express-async-handler');
const Article = require('../Models/articleModel');
const UserAuthor =require('../Models/userAuthorModel')



AdminApp.post("/admin",expressAsyncHandler(createUserOrAuthor))

///get users from db
AdminApp.get("/users",expressAsyncHandler(async(req,res)=>{
    const users=await UserAuthor.find({$and:[{role:'user'}]})
    res.status(200).send({message:"Dbusers",payload:users})

}))
///get authors from db
AdminApp.get("/authors",expressAsyncHandler(async(req,res)=>{
    const authors=await UserAuthor.find({$and:[{role:'author'}]})
    res.status(200).send({message:"Dbauthors",payload:authors})

}))

///block   user
AdminApp.put("/block-user/:email",expressAsyncHandler(async(req,res)=>{
    ///get email
    const {email}=req.params
    // const {isActive}=req.body
    const user =await UserAuthor.findOneAndUpdate({email},{isActive:false},{new:true})
    if(!user){
        res.status(404).send({message:"user not found"})
    }
    else{
        res.send({message:"User updated"})
    }
   
    
}))

///unblock author
AdminApp.put("/unblock-user/:email",expressAsyncHandler(async(req,res)=>{
    ///get email
    const {email}=req.params
    // const {isActive}=req.body
    const user=await UserAuthor.findOneAndUpdate({email},{isActive:true},{new:true})
    if(!user){
        res.status(404).send({message:"user not found"})
    }
    else{
        res.send({message:"Unblocked user"})
    }
}))

AdminApp.put("/block-author/:email",expressAsyncHandler(async(req,res)=>{
    ///get email
    const {email}=req.params
    // const {isActive}=req.body
    const user =await UserAuthor.findOneAndUpdate({email},{isActive:false},{new:true})
    if(!user){
        res.status(404).send({message:"user not found"})
    }
    else{
        res.send({message:"Author updated"})
    }
   
    
}))

///unblock author
AdminApp.put("/unblock-author/:email",expressAsyncHandler(async(req,res)=>{
    ///get email
    const {email}=req.params
    // const {isActive}=req.body
    const user=await UserAuthor.findOneAndUpdate({email},{isActive:true},{new:true})
    if(!user){
        res.status(404).send({message:"user not found"})
    }
    else{
        res.send({message:"Unblocked author"})
    }
}))














module.exports=AdminApp