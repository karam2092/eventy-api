
const express=require("express")
const eventController=require("../controllers/events.controler.cjs")

const router=express.Router()

//get events
router.get("/api/events",eventController.getEvents)
//create event
router.post("/api/events",eventController.createEvent)





module.exports = router
