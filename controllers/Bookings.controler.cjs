
const bookingSchema=require("../models/Booking.schema.js")



exports.getMyBookings = async function(req,res){
    try{
        let bookings = await bookingSchema.find({userId:req.body.userId}).populate('eventId')
        return res.json({message:"bookings fetched",bookings:bookings})
        
    }catch(error){
      console.log("error:",error)
    }
    
}  

exports.getAttendance=async function(req,res){
    try{
     if(req.user.role==="organizer"||req.user.role==="admin"){
        let eventId=req.params.id
        let bookings = await bookingSchema.find({eventId:eventId}).populate('userId')
        return res.json({message:"attendance fetched",attendance:bookings})

     }else{
             return res.status(403).json({message:"forbidden"})
            }
    }catch(error){
      console.log("error:",error)
    }
}


exports.createBooking=async function(req,res){
    try{
        let newBooking = await bookingSchema.create({eventId:req.params.id, userId:req.body.userId})
        
        return res.json({message:"booking created",NewBooking:newBooking})


    }catch(error){
        console.log("error:",error)
    }
 }



exports.deleteBooking = async function(req,res){
    try{
        let booking = await bookingSchema.findByIdAndDelete(req.params.id)
        return res.json({message:"booking deleted",booking:booking})

    }catch(error){
      console.log("error:",error)
    }
}



