import redis from "../../shared/redis/redis.js"
const protect=async (req,res,next)=>{
    try{
        const sessionID = req.cookies?.session
        if(!sessionID){
            return res.status(400).json({message:"session not found"})
        }
        const session =  await redis.get(`session:${sessionID}`)
        if(!session){
            return res.status(400).json({message:"invalid session"})
        }
        req.user = JSON.parse(session)
        next()
    } catch (error) {
        return res.status(500).json({message:`protect error ${error.message}`})
        
    }
}

export default protect