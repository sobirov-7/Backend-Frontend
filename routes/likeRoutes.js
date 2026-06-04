const router = require("express").Router()
const authMiddleware = require("../middleware/authMiddleware")
const validationMiddleware = require("../middleware/validationMiddleware")
const { likeValidation } = require("../validation/likeValidation")
const { postLike, getLikes, deleteLike } = require("../controllers/likeController")

router.post("/postLike", authMiddleware, likeValidation, validationMiddleware, postLike)
router.get("/getLikes", getLikes)
router.delete("/deleteLike/:id", authMiddleware, deleteLike)

module.exports = router