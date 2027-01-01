const jwt= require('jsonwebtoken');

module.exports = (req,res,next)=>{
  try{
    const fullToken = req.headers.authorization
    const token = fullToken?.split(' ')[1]

    if(!token){res.status(403).send("Access Denied")}
    const decodedToken = jwt.verify(token,process.env.JWT_SECRET)
    req.user =decodedToken

    next()

} catch(err){
   console.log(err)
   res.status(401).send("Invalid token")
}
 }