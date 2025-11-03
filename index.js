const express = require("express")
const cors = require('cors')
const connectToDb = require("./config/db") 
require ("./config/nodemailer")
const app = express()

const dotenv = require("dotenv")
dotenv.config()

//routers
const usersRouter = require("./routes/userRoutes")
const authRouter = require("./routes/authRoutes")
const cartRouter = require("./routes/cartRoutes")
const sendWelcomeMail = require ("./mailtemplates/welcomeMail")
// const blogRouter = require("./routes/blogRoutes")
const productRouter = require("./routes/productRoutes")
//sendWelcomeMail("Temmy", "jemeelahtemileyi@gmail.com")

const PORT = process.env.PORT
connectToDb()
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})


app.use(express.json())
app.use(cors())



app.get("/test", (req, res) => {
    res.send("Nice Having you")
})



app.use("/api/users", usersRouter)
app.use("/api/auth", authRouter)
app.use("/api/products", productRouter)
app.use("/api/carts", cartRouter)


//app.use("/", blogRouter)
//n2bkYp165zi8BMeZ
//mongodb+srv://temmy6056_db_user:n2bkYp165zi8BMeZ@cluster0.meebasl.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0