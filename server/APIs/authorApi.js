const exp=require('express')
const AuthorApp=exp.Router()
const expressAsyncHandler = require('express-async-handler');
const Article=require("../Models/articleModel")
const {requireAuth, clerkMiddleware} =require('@clerk/express')///////it is a middleware . which has the internal bussiness logic to verify the token
require('dotenv').config()

AuthorApp.use(clerkMiddleware())

const createUserOrAuthor=require('./createUserOrAuthor')

AuthorApp.post("/author",expressAsyncHandler(createUserOrAuthor))

///get all articles
AuthorApp.get("/articles",expressAsyncHandler(async(req,res)=>{
    /////find articles from db
    const ListofArticles=await Article.find({isArticleActive:true})
    res.status(200).send({message:"articles",payload:ListofArticles})
}))


AuthorApp.get('/unauthorized',(req,res)=>{
    res.send({message:"Unothorized request......please login"})
})

////create Article
AuthorApp.post("/article",expressAsyncHandler(async(req,res)=>{
    ///get the data
    const newArticleObj=req.body
    const newArticle=new Article(newArticleObj)
    const  articleObj=await newArticle.save()
    res.status(201).send({message:"artcile published",payload:articleObj})
}))

/////update the article
AuthorApp.put("/article/:articleId",expressAsyncHandler(async(req,res)=>{
    ///get modifiedarticle
    const modifiedArticle=req.body
    ///update article by id
    const dbRes=await Article.findByIdAndUpdate(modifiedArticle._id,{...modifiedArticle},{returnOriginal:false})
    //send res
    res.status(200).send({message:"Article modiefied",payload:dbRes})
}))

////////////Soft_Delete of the article by ID
AuthorApp.put("/articles/articleId",expressAsyncHandler(async(req,res)=>{
    ///get modifiedarticle
    const modifiedArticle=req.body
    ///update article by id
    const dbRes=await Article.findByIdAndUpdate(modifiedArticle._id,{...modifiedArticle},{returnOriginal:false})
    //send res
    res.status(200).send({message:"Article deleted",payload:dbRes})
}))


module.exports=AuthorApp