

require("dotenv").config()
const express=require('express')
const connectToDB=require("./config/database.js")

//routers
const userRouter=require("./routers/user.router.cjs")
const bookRouter=require("./routers/book.router.cjs")
const eventRouter=require("./routers/event.router.cjs")

const app=express()
app.use(express.json())

app.use("/",userRouter)
app.use("/",bookRouter)
app.use("/",eventRouter)



connectToDB()



app.use(function(req,res){
    res.status(404).send({url:req.originalUrl + ' not found'})
})

app.listen(process.env.port,()=>{
    console.log(`Server started on port ${process.env.port}`)
})

