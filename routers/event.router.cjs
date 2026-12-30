
const express=require("express")
const eventController=require("../controllers/events.controler.cjs")
const authMiddleware=require("../middlewares/auth.js")
const router=express.Router()

//get events
router.get("/api/events",authMiddleware,eventController.getEvents)
//create event
router.post("/api/events",authMiddleware,eventController.createEvent)





module.exports = router
