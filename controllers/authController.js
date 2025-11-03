const userModel = require("../models/userModel")
const bcrypt = require("bcryptjs")
const generateString = require("../utils/randomStr")
const verificationMail = require ("../mailtemplates/verificationtMail")
const jwt =require ("jsonwebtoken")
const blacklistedToken =require("../models/blacklistedToken")
const resetPasswordMail = require ("../mailtemplates/resetpasswordmail")
const { response } = require("express")

// create
// find
// findById
// findOne
// findByIdAndUpdate
// findByIdAndDelete

const signup = async (req, res) => {
    const {password, name, email}=req.body
    try {
        //hash paassword
        const salt = await bcrypt.genSalt(10)
        const hashPassword= await bcrypt.hash(password, salt)

        //generate Token
        const verificationToken = generateString(8)

        //validity
        const verificationExp = Date.now() + 1000*60*20
        const user = await userModel.create({...req.body, password: hashPassword, verificationToken, verificationExp})
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Signup unsuccessful"
            })
        }

        //send verification mail
        verificationMail(name, email, verificationToken)

        //send welcome mail
        // sendWelcomeEmail(name, user.email)
        
        res.status(201).json({
            success: true,
            message: "Signup successful"
        })

    } catch (error) {
        console.log(error)
    }
}

const login = async (req, res) => {
    const { email, password } = req.body
    try {
        // find the user witht the email
        const user = await userModel.findOne({ email }).select("+password")
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Email or password is incorrect"
            })
        }

        // check if password is correct
        const isCorrectPassword = await bcrypt.compare(password, user.password)
        if (!isCorrectPassword) {
            return res.status(404).json({
                success: false,
                message: "Email or password is incorrect"
            })
        }
        // generate access token
        const token = jwt.sign({ email, id: user._id }, process.env.jwt_secret, {
            expiresIn: process.env.jwt_exp
        })

        res.status(200).json({
            success: true,
            token
        })
    } catch (error) {
        console.log(error)
    }
}

const logout = async (req, res) => {
    const token = req.headers.authorization.split(" ")[1]
    try {
        if(!token){
             return res.status(403).json({
                success: false,
                message: "Token is required"
            })
        }
        await blacklistedToken.create({ token })
        res.status(200).json({
            success: true,
            message: "logout successfully!"
        })
    } catch (error) {
        console.log(error)

    }
}

////verify access token
// const verifyAccessToken = async(req, res)=>{
    
//  try {
//     const { email } = jwt.verify(token, process.env.jwt_secret)

//     const accessToken =  await blacklistedToken.findOne({token})
//        if(accessToken){
//          return res.status(404).json({
//                success: false,
//                message: "Token blacklisted"
//         })
//        }
        
//        const user = await userModel.findOne({ email })
//         if (!user) {
//             return res.status(404).json({
//                 success: false,
//                 message: "User not found"
//             })
//         }
//  } catch (error) {
//     console.log(error);
    
//  }

// }

const verificationUser = async (req, res) => {
    console.log(req.params)
    const { token } = req.params
    try {
        // find the user with the token
        const user = await userModel.findOne({ verificationToken: token })
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "Token is invalid or has been verified"
            })
        }

        // check if it hasn't expired
        if (Date.now() > user.verificationExp) {
            return res.status(400).json({
                success: false,
                message: "Token has expired"
            })
        }

        // await userModel.findByIdAndUpdate(user._id, {verificationExp: null, verificationToken: null, isVerified: true})

        user.verificationToken = null
        user.verificationExp = null
        user.isVerified = true
        await user.save()

        res.status(200).json({
            success: true,
            message: "Account verified succesfully!"
        })
    } catch (error) {
        console.log(error)
    }
}

//reset password
const resetPassword= async(req, res)=>{
const {email} = req.body
try {
    const user = await userModel.findOne({email})
    if(!user){
          return res.status(404).json({
            success:false,
            message:"no user found"
        })
    }

// generate access token
        const token = jwt.sign({ email, id: user._id }, process.env.jwt_secret, {
            expiresIn: process.env.jwt_exp
        })
        //send reset password mail
   await resetPasswordMail(email, user.name, token ) 
        return res.status(200).json({
            success:true,
            message:"check your mail to continue this action!",
            token
        })
    
} catch (error) {
    console.log(error);
    
}
}

//reset password page
const resetPasswordPage =async(req, res)=>{
    const token = req.params.token
    const {newPassword} = req.body
 try {
    if( !newPassword){
     return res.status(400).json({
            success:false,
            message:"password required!"
        })
    }

    const decoded = jwt.verify(token, process.env.jwt_secret);
    const user = await userModel.findById(decoded.id);

     //hash paassword
        const salt = await bcrypt.genSalt(10)
        const hashPassword= await bcrypt.hash(newPassword, salt)
         // find the user with the token
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "no user found"
            })
        }

         user.password = hashPassword;
         await user.save();

          return res.status(200).json({
            success:true,
            message:"Password Update Successfully!"
        })
 } catch (error) {
    console.log(error);
    
 }
}
module.exports = {
    signup,
    login,
    resetPassword,
    resetPasswordPage,
    logout,
    verificationUser
}