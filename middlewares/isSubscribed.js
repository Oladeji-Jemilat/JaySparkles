const isSubscribed = async(req, res, next)=>{
const isSubscribed = true
if(!isSubscribed){
    return res.status(403).json({
        success:false,
        message:"subscribe to perfom this action!"
    })
}
next()
}

module.exports = {
    isSubscribed
}