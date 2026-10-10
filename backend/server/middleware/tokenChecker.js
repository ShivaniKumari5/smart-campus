const jwt= require("jsonwebtoken");
const KEY= process.env.JWT_KEY

const tokenCheckerMid= async(req,res,next)=>{
const token = req.headers.authorization;
console.log(req.headers);
    if(token){
console.log(req.headers.authorization);
        jwt.verify(token,KEY,(error,decoded)=>{
            if(error){
                console.log(error);
                res.status(400).json({
                    status:400,
                    success:false,
                    message:error.message
                })
                
            }else{
                console.log("decoded");
                req.decoded=decoded;
                next();
                
            }
        });

    }else{
      res.status(400).json({
      message: "unauthorized",
      status: 400,
      success: false,
    });
    }
}
module.exports= tokenCheckerMid;




// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJuYW1lIjoiUml5YSIsImVtYWlsIjoiUml5YUBnbWFpbC5jb20iLCJpYXQiOjE3ODQwNDUyNjQsImV4cCI6MTc4NDA0NjI2NH0.XN1ptFf9xodIaNbIFfdybsLJ4XlGEsZAwXrUEWzb07M