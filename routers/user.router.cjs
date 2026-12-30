
const express=require("express")
const userController=require("../controllers/users.controler.cjs")

const router=express.Router()


//login
router.post("/api/login",userController.login)

//Register
router.post("/api/register",userController.register)

module.exports = router

