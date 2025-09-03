import jwt from "jsonwebtoken";

export async function authAdmin(req,res,next){
    const atoken=req.headers["authorisation"]?.split(" ")[1];
    if(!atoken) return  res.json({ success: false, message: "Token Required" });
    try{
        jwt.verify(atoken,process.env.JWT_SECRET_TOKEN,(err,decoded)=>{
            if(err)return res.json({success:false,message:"Token is Invalid"});
            req.body.email = decoded.email; 
            next();
        })
    }catch(err){
        console.log(err.message);
        res.json({success:false,message:err.message});
    }
}