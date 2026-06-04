const express = require("express")
const authRouter = express.Router()
const { registerUser, loginUser } = require("../controllers/authController")
const { registerValidation, loginValidation } = require("../validation/authValidation")
const validationMiddleware = require("../middleware/validationMiddleware")

authRouter.post("/registerUser", registerValidation, validationMiddleware, registerUser)
authRouter.post("/loginUser", loginValidation, validationMiddleware, loginUser)

module.exports = { authRouter }