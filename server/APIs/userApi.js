const exp=require('express')
const UserApp=exp.Router()
const createUserOrAuthor=require('./createUserOrAuthor')
const expressAsyncHandler = require('express-async-handler');
const Article = require('../Models/articleModel');

UserApp.post("/user",expressAsyncHandler(createUserOrAuthor))
///////Add comment
UserApp.put("/comment/:articleId",expressAsyncHandler(async(req,res)=>{
    //get the comment
    const commentObj=req.body
    ///add comment to article array
    const articleWithComment=await Article.findOneAndUpdate({articleId:req.params.articleId},{$push:{comments:commentObj}},{returnOriginal:false})
    res.status(200).send({message:"commentAdded",payload:articleWithComment})
}))

module.exports=UserApp