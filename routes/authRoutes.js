const express = require("express")
const { signup, login, verificationUser, logout, resetPassword, resetPasswordPage} = require("../controllers/authController")
const isLoggedIn =require("../middlewares/isLoggedIn")
const authRouter = express.Router()

authRouter.post("/signup", signup)
authRouter.post("/login", login)
authRouter.post("/logout", isLoggedIn, logout)
authRouter.post("/verify/:token", verificationUser)
authRouter.post("/resetpassword", resetPassword)
authRouter.post("/resetpasswordpage/:token", resetPasswordPage)

//authRouter.post("/varifyaccess/:token", verifyAccessToken)

module.exports = authRouter
