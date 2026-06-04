const { body } = require("express-validator")

exports.cardValidation = [
  body("name")
    .notEmpty().withMessage("Mahsulot nomi kiritilishi shart"),

  body("price")
    .notEmpty().withMessage("Narx kiritilishi shart")
    .isNumeric().withMessage("Narx son bo'lishi kerak"),

  body("img")
    .notEmpty().withMessage("Rasm linki kiritilishi shart"),
]