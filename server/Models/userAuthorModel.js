const mongoose=require('mongoose')
const UserAuthorSchema=mongoose.Schema({
    role:{
        type:String,
        required:true
    },
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        // required:true
    },
    email:{
        type:String,
        required:true
    },
    profileImageUrl:{
        type:String,
        required:true
    },
    isActive:{
        type:Boolean,
        required:true
    }
})
////create models
 const UserAuthor=mongoose.model('userauthor',UserAuthorSchema)
 module.exports=UserAuthor