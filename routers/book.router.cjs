

const express=require("express")
const bookController=require("../controllers/Bookings.controler.cjs")

const router=express.Router()


//get my bookings
router.get("/api/my-bookings",bookController.getMyBookings)

//get attendance
router.get("/api/events/:id/attendees",bookController.getAttendance)


//create booking
router.post("/api/events/:id/book",bookController.createBooking)



//delete booking
router.delete("/api/bookings/:id",bookController.deleteBooking)




module.exports = router

