

const express=require("express")
const bookController=require("../controllers/Bookings.controler.cjs")
const authMiddleware=require("../middlewares/auth.js")
const router=express.Router()


//get my bookings
router.get("/api/my-bookings",authMiddleware,bookController.getMyBookings)

//get attendance
router.get("/api/events/:id/attendees",authMiddleware,bookController.getAttendance)


//create booking
router.post("/api/events/:id/book",authMiddleware,bookController.createBooking)


//delete booking
router.delete("/api/bookings/:id",authMiddleware,bookController.deleteBooking)




module.exports = router

