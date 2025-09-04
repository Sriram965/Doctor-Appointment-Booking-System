import jwt from "jsonwebtoken"

export async function authUser(req,res,next){
    const atoken=req.headers["authorization"]?.split(" ")[1];
    if(!atoken) return res.json({success:false,message:"Token Invalid"})
    jwt.verify(atoken,process.env.JWT_SECRET_TOKEN,(err,decoded)=>{
        if(err) return res.json({success:false,message:err.message});
        req.user={email:decoded.email};
        next();
    })
    
}