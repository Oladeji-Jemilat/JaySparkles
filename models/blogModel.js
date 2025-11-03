//allows mongoose
const mongoose = require("mongoose")

//blog model

const blogSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    content:{
        type:String,
        required:true
    },

    author:{
        type:String,
        required:true
    }
})

//create new model
const blogModel = ("blogs", blogSchema)

module.exports = blogModel