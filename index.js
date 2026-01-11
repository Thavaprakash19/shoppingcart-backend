require("dotenv").config()
const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
  res.send("Backend is running 🚀")
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
const authRoutes = require("./routes/auth")
app.use("/api/auth", authRoutes)

const productRoutes = require("./routes/products")
app.use("/api/products", productRoutes)

const cartRoutes = require('./routes/cart')
app.use('/api/cart', cartRoutes)

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err))
