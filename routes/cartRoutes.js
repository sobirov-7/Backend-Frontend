const router = require("express").Router()
const authMiddleware = require("../middleware/authMiddleware")
const validationMiddleware = require("../middleware/validationMiddleware")
const { cartValidation } = require("../validation/cartValidation")
const { addToCart, getCart, removeFromCart } = require("../controllers/cartController")

router.post("/addToCart", authMiddleware, cartValidation, validationMiddleware, addToCart)
router.get("/getCart", authMiddleware, getCart)
router.delete("/removeFromCart/:id", authMiddleware, removeFromCart)

module.exports = router