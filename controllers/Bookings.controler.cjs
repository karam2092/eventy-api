
const bookingSchema=require("../models/Booking.schema.js")
const eventSchema=require("../models/event.schema.js")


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
        
        let event = await eventSchema.findById(req.params.id)
        let bookingsCount = await bookingSchema.countDocuments({eventId:req.params.id})
        let userBooking = await bookingSchema.findOne({eventId:req.params.id,userId:req.user._id})

       
        if(bookingsCount >= event.capacity || event.date < new Date() || userBooking){
            return res.status(400).json({message:"Event is out of bookings or already booked by user"})
        }
        
        let newBooking = await bookingSchema.create({eventId:req.params.id, userId:req.user._id})
        
        return res.json({message:"booking created",NewBooking:newBooking})


    }catch(error){
        console.log("error:",error)
    }
 }



exports.deleteBooking = async function(req,res){
    try{
        let booking = await bookingSchema.findByIdAndDelete(req.params.id)
        return res.json({message:"your booking has been cancelled",booking:booking})

    }catch(error){
      console.log("error:",error)
    }
}



