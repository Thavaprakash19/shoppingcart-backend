const express = require("express")
const Product = require("../models/Product")

const router = express.Router()

// CREATE
router.post("/", async (req, res) => {
  try {
    const { name, price } = req.body
    const product = new Product({ name, price })
    const savedProduct = await product.save()
    res.status(201).json(savedProduct)
  } catch (err) {
    res.status(400).json(err)
  }
})

// READ
router.get("/", async (req, res) => {
  const products = await Product.find()
  res.json(products)
})

// UPDATE
router.put("/:id", async (req, res) => {
  const updated = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  )
  res.json(updated)
})
router.post("/bulk", async (req, res) => {
  try {
    const products = await Product.insertMany(req.body)
    res.status(201).json({
      message: "Products added successfully",
      count: products.length,
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// DELETE
router.delete("/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id)
  res.json({ message: "Product deleted" })
})

module.exports = router
