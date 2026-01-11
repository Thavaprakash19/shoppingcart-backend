const express = require('express')
const Cart = require('../models/Cart')

const router = express.Router()

// Add to cart
router.post('/add', async (req, res) => {
  const { productId } = req.body

  let item = await Cart.findOne({ productId })

  if (item) {
    item.quantity += 1
    await item.save()
    return res.json(item)
  }

  const newItem = new Cart({ productId })
  await newItem.save()
  res.json(newItem)
})

// Get cart items
router.get('/', async (req, res) => {
  const cartItems = await Cart.find().populate('productId')
  res.json(cartItems)
})

// Increase quantity
router.put('/increase/:id', async (req, res) => {
  const item = await Cart.findById(req.params.id)
  item.quantity += 1
  await item.save()
  res.json(item)
})

// Decrease quantity
router.put('/decrease/:id', async (req, res) => {
  const item = await Cart.findById(req.params.id)

  if (item.quantity > 1) {
    item.quantity -= 1
    await item.save()
    return res.json(item)
  }

  await Cart.findByIdAndDelete(req.params.id)
  res.json({ message: 'Item removed' })
})

// Remove item
router.delete('/:id', async (req, res) => {
  await Cart.findByIdAndDelete(req.params.id)
  res.json({ message: 'Removed from cart' })
})

module.exports = router
