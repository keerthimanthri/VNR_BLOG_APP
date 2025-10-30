const mongoose=require('mongoose')
///create author schema
const authorData=new mongoose.Schema({
    nameOfAuthor:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    profileImageUrl:{
        type:String
    }
})
/////////create comments Schema
const userCommentsSchema=new mongoose.Schema({
    nameOfUser:{
        type:String,
        required:true
    },
    comment:{
        type:String,
        required:true
    }
})
/////create Article schema
const articleSchema=new mongoose.Schema({
    authorData:authorData,
    articleId:{
        type:String,
        required:true
    },
    title:{
        type:String,
        required:true
    },
    category:
    {
        type:String,
        required:true

    },
    content:{
        type:String,
        required:true
    },
    dateOfCreation:{
        type:String,
        required:true
    },
    dateOfModification:{
        type:String,
        required:true
    },
    comments:[userCommentsSchema],
    isArticleActive:{
        type:Boolean,
        required:true
    }


})

////create model
const Article=new mongoose.model('Article',articleSchema)
module.exports=Article