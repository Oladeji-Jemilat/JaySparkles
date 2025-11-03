const nodemailer = require ("nodemailer")
const dotenv = require("dotenv")
dotenv.config()

const transporter = nodemailer.createTransport({
    host:"smtp.gmail.com",
    port:465,
    secure:true,
    auth:{
        user:process.env.APP_USER,
        pass:process.env.APP_PASS
    }
})

transporter.verify((err, success)=>{
    if(success){
        console.log("nodemailer is ready to send mails");
        
    }
    else{{

        console.log(err);
        
    }}
})

module.exports = transporter