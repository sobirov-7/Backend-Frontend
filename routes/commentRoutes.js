const router = require("express").Router()
const authMiddleware = require("../middleware/authMiddleware")
const validationMiddleware = require("../middleware/validationMiddleware")
const { commentValidation } = require("../validation/commentValidation")
const { addComment, getComments, deleteComment } = require("../controllers/commentController")

router.post("/addComment", authMiddleware, commentValidation, validationMiddleware, addComment)
router.get("/getComments", getComments)
router.delete("/deleteComment/:id", authMiddleware, deleteComment)

module.exports = router