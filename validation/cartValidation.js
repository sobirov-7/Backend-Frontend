const { body } = require("express-validator")

exports.cartValidation = [
  body("cardId")
    .notEmpty().withMessage("Card ID kiritilishi shart")
    .isNumeric().withMessage("Card ID son bo'lishi kerak"),

  body("quantity")
    .optional()
    .isNumeric().withMessage("Miqdor son bo'lishi kerak"),
]