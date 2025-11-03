const userModel = require("../models/userModel")

//get all user
const getAllUsers = async(req, res) =>{
try {
    const users= await userModel.find()
    if (!users) {
            return res.status(400).json({
                success: false,
                message: "uncompleted!"
            })
        }

        res.status(200).json({
            success: true,
            message: " Completed!",
            users
        })

} catch (error) {
    console.log(error);
    
}
}

//find user by id
const getUserById = async(req, res) =>{
    const { id } = req.params
try {
    const user= await userModel.findById(id)
          if (!user) {
            return res.status(404).json({
                success: false,
                message: "user does not exist"
            })
        }

        res.status(200).json({
            success: true,
            message: "user existed!",
            user

        })

} catch (error) {
    console.log(error);
    
}
}
//get user by query
const getUserByQuery = async(req, res) =>{
     const {email} = req.body
try {
    const user= await userModel.findOne({email, isVerified:true})
          if (!user) {
            return res.status(404).json({
                success: false,
                message: `unverified user`
            })
        }

        res.status(200).json({
            success: true,
            message: `user with mail:(${email}) exist!`,
            user
        })

} catch (error) {
    console.log(error);
    
}
}

//update user
const updateUser = async (req, res)=>{
    const { id } = req.params
    try {
        const user = await userModel.findByIdAndUpdate(id, req.body)
         if (!user) {
            return res.status(404).json({
                success: false,
                message: "user not found!"
            })
        }

          res.status(200).json({
            success: true,
            message: "user updated successfully!",
            user
        })
    } catch (error) {
        console.log(error);
        
    }
}
const deleteUser = async (req, res) =>{
    const { id } = req.params
    try {
        await userModel.findByIdAndDelete(id)
        res.status(404).json({
        success:true,
        message:"user deleted sucessfully!"
        })
    
    } catch (error) {
        console.log(error);
    }
}

module.exports = {
    // signUp,
    getAllUsers,
    getUserById,
    getUserByQuery,
    updateUser,
    deleteUser

}
