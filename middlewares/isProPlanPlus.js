const isProPlanPlus = async(req, res, next)=>{
const user = req.body
if(user.plan !== "basic"){
    return res.status(403).json({
        success:false,
        message:"upgrade your subscription!"
    })
}
next()
}

module.exports = {
    isProPlanPlus
}