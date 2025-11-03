const express = require("express")
const {getAllUsers, getUserById, getUserByQuery, updateUser, deleteUser} = require("../controllers/userController")
const isLoggedIn = require("../middlewares/isLoggedIn")
const {isAdmin}= require("../middlewares/isAdmin")
const {isSubscribed} = require("../middlewares/isSubscribed")
const {isBasicPlan} = require("../middlewares/isBasicPlan")
const {isProPlan}=require("../middlewares/isProPlan")
const {isProPlanPlus}=require("../middlewares/isProPlanPlus")
const {isVerified} = require("../middlewares/isVerified")
const userRouter = express.Router()


userRouter.get("/", isLoggedIn, getAllUsers)
userRouter.get("/single", isLoggedIn, isVerified, getUserByQuery)
userRouter.get("/:id", getUserById)
userRouter.put("/:id", isLoggedIn, isSubscribed, updateUser)
userRouter.delete("/:id", isLoggedIn, isAdmin, deleteUser)





module.exports = userRouter