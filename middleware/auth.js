const jwt = require("jsonwebtoken");
const { ResponseHandler } = require("../helper/response-handler");
require('dotenv').config();


jwtauthmiddleware=(req,res,next)=>{
    //checking if token is given or not
    const authorization=req.headers.authorization
    if(!authorization){
        ResponseHandler.failResponse(res,404,"no token found");
    }
    const token=authorization.split(' ')[1];
    console.log("token from auth middleware...........................",token);
    if(!token) {
        return ResponseHandler.failResponse(res,404,"no token found")
    }
    try{
        const decoded=jwt.verify(token,process.env.seceretkey);
        console.log("decoded from auth middleware...........................",decoded);
        req.user=decoded;
        next();
    }catch(err){
        console.error(err);
        return ResponseHandler.failResponse(res,404,"token expired, login again")
    }
}

const generatetoken=(userData)=>{
    return jwt.sign(userData,process.env.seceretkey,{expiresIn:"1d"});
}




module.exports={jwtauthmiddleware,generatetoken};
