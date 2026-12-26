

const dns = require('node:dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);

require("dotenv").config()
const express=require('express')
const mongoose=require('mongoose')

const app=express()
app.use(express.json())



const uri=process.env.MONGO_URI
    
const connectToDB =async()=>{

    try{
        mongoose.set('strictQuery', false);
        await mongoose.connect(uri);
        console.log("Connected to DB");

    }catch(error){
        console.log(error)
        process.exit()
    }
}

connectToDB()




app.listen(process.env.port,()=>{
    console.log(`server started on port ${process.env.port}`)
})

