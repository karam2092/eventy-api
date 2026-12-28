
const mongoose=require('mongoose')

const Schema=mongoose.Schema


const userSchema=new Schema({
    name:String,
    email:String,
    role:{type:String,default:"attendee"},
    phone:{type:String,unique:true},
    password:String
})

module.exports=mongoose.model('Users',userSchema)