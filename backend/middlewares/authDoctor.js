import jwt from "jsonwebtoken"

export async function authDoctor(req,res,next){
    const dtoken=req.headers["authorization"]?.split(" ")[1];
    if(!dtoken) return res.json({success:false,message:"Token Invalid"})
    jwt.verify(dtoken,process.env.JWT_SECRET_TOKEN,(err,decoded)=>{
        if(err) return res.json({success:false,message:err.message});
        req.user={id:decoded.id};
        next();
    })  
}