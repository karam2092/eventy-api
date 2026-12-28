

const mongoose=require('mongoose')
const Schema=mongoose.Schema


const bookingSchema=new Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:'Users'},
    eventId:{type:mongoose.Schema.Types.ObjectId,ref:'events'}
    
})

module.exports=mongoose.model('bookings',bookingSchema)