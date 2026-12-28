

const mongoose=require('mongoose')
const Schema=mongoose.Schema


const eventSchema=new Schema({
    name:String,
    city:String,
    description:String,
    date:Date,
    location:String,
    capacity:{type:Number,max:1000},
})


module.exports=mongoose.model('events',eventSchema)