const eventSchema=require("../models/event.schema.js")


exports.getEvents = async function(req,res){
    try{
        
        let events = await eventSchema.find(
            { city:req.query.city,
              date:req.query.date}
        )
        return res.json({message:"events fetched",events:events})
    

    }catch(error){
        console.log("error:",error)
    }
    
}



exports.createEvent=async function(req,res){

    try{
        
     if(req.user.role==="organizer"){
        let newEvent = new eventSchema(req.body)
        let event = await newEvent.save()
        return res.json({message:"event created",event:event})

        }else{
            return res.status(403).json({message:"forbidden"})
       }
    }catch(error){
        console.log("error:",error)
    }
}




       
                
            
