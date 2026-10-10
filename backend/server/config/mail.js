const  mail = require('nodemailer');

// Transport = mail kis company to send karni (Server mail)
// Inside Transport 
// meta data about mail which you have send to others.
require('dotenv').config()
let EMAIL = process.env.EMAIL;
let EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;

// Create a transporter using SMTP
const smtpTransport = mail.createTransport({
  service:"Gmail",
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // use STARTTLS (upgrade connection to TLS after connecting)
  auth: {
    user: EMAIL,
    pass: EMAIL_PASSWORD,
  },
});

const mymailFun = async (req,callback)=>{
    const message ={
        from:'Study Group here !! - Do not Reply',
        // to:req.tosend,//[first@gmail.com,second@gamil.com,third@gmail.com]
        to:req.to,
        subject:req.subject,
        html:req.html,
        // text:req.text
    };
    smtpTransport.sendMail(message,function(err,info){
        if(err){
            console.log(err)
            callback({"status":false,"msg":err})
        }else{
            callback({"status":true,"msg":"Mail  send", status:true})
        }
    });
};


module.exports = { mymailFun }
