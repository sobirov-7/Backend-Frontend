const { body } = require("express-validator")

exports.sliderValidation = [
  body("title")
    .notEmpty().withMessage("Sarlavha kiritilishi shart"),

  body("img")
    .notEmpty().withMessage("Rasm linki kiritilishi shart"),
]