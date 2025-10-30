const exp=require('express')
const app=exp()
const mongoose=require('mongoose')
const UserApp = require('./APIs/userApi')
const AuthorApp = require('./APIs/authorApi')
const AdminApp = require('./APIs/adminApi')
const createUserOrAuthor=require('./APIs/createUserOrAuthor')
const cors =require('cors')
app.use(cors())
//import the env
require('dotenv').config()
app.use(exp.json())
const port=process.env.PORT || 4000




///----------connecting to the mongodb-------------////////
mongoose.connect(process.env.DBURL)
.then(()=>{
    ///assign port number
app.listen(port,()=>console.log("server listening to the port",port))
    console.log("DB connection is successful")
})
.catch(err=>console.log("DB is not connected"))


//////------connect the APIS -------------
app.use('/user-api',UserApp)
app.use('/author-api',AuthorApp)
app.use('/admin-api',AdminApp)

///////error handler
app.use((err,req,res,next)=>{
    console.log("err object in express error handler :",err)

    res.send({message:err.message})
})

