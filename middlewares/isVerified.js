const isVerified = async (req, res, next)=>{
const isVerified = true
if(!isVerified){
    return res.status(404).json({
        success:false,
        message:"kindly verify to continue this action!"
    })
}
next()
}

module.exports ={ isVerified}