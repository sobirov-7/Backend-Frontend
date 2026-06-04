const router = require("express").Router()
const authMiddleware = require("../middleware/authMiddleware")
const validationMiddleware = require("../middleware/validationMiddleware")
const { cardValidation } = require("../validation/cardValidation")
const { postCard, getCards, updateCard, deleteCard } = require("../controllers/cardController")

router.post("/postCard", authMiddleware, cardValidation, validationMiddleware, postCard)
router.get("/getCards", getCards)
router.put("/updateCard/:id", authMiddleware, cardValidation, validationMiddleware, updateCard)
router.delete("/deleteCard/:id", authMiddleware, deleteCard)

module.exports = router