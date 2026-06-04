const CartItem = require("../models/CartItem")
const Card = require("../models/Card")

exports.addToCart = async (req, res) => {
  try {
    const { cardId } = req.body
    const userId = req.user.id

    const existing = await CartItem.findOne({
      where: { userId, cardId }
    })

    if (existing) {
      await existing.update({
        quantity: existing.quantity + 1
      })

      return res.json(existing)
    }

    const item = await CartItem.create({
      userId,
      cardId,
      quantity: 1
    })

    res.status(201).json(item)

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}

exports.getCart = async (req, res) => {
  try {
    const items = await CartItem.findAll({
      where: {
        userId: req.user.id
      },
      include: [
        {
          model: Card
        }
      ]
    })

    res.json(items)

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}

exports.removeFromCart = async (req, res) => {
  try {
    const item = await CartItem.findByPk(req.params.id)

    if (!item) {
      return res.status(404).json({
        message: "ITEM NOT FOUND"
      })
    }

    await item.destroy()

    res.json({
      message: "ITEM REMOVED"
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}