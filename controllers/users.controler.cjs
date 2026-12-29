const userSchema=require("../models/user.schema.js")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

exports.login=async(req,res)=>{
    try{
        let user = await userSchema.findOne({email:req.body.email})
        if(!user || !user.comparePassword(req.body.password)){
            return res.status(401).json({message:"invalid email or password"}) 
         }
    
        const token = jwt.sign({_id:user._id ,email:user.email ,name:user.name ,role:user.role},process.env.JWT_SECRET)
        return res.json({message:"Login successful",user:{name:user.name,email:user.email,token:token}})
    
        }catch(error){
          console.log("error:",error)
          
        }   
}

exports.register=async(req,res)=>{
    try{
        let newUser=new userSchema(req.body)
        newUser.password=await bcrypt.hash(newUser.password,10)
        await newUser.save()
        return res.json({message:"User registered successfully",user:newUser}) 
        
    }catch(error){
        console.log("error:",error)
    }
}





