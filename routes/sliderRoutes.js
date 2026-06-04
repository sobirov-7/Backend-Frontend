const router = require("express").Router()
const authMiddleware = require("../middleware/authMiddleware")
const validationMiddleware = require("../middleware/validationMiddleware")
const { sliderValidation } = require("../validation/sliderValidation")
const { addSlide, getSlides, updateSlide, deleteSlide } = require("../controllers/sliderController")

router.post("/addSlide", authMiddleware, sliderValidation, validationMiddleware, addSlide)
router.get("/getSlides", getSlides)
router.put("/updateSlide/:id", authMiddleware, sliderValidation, validationMiddleware, updateSlide)
router.delete("/deleteSlide/:id", authMiddleware, deleteSlide)

module.exports = router