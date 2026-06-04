const { body } = require("express-validator")

exports.likeValidation = [
  body("cardId")
    .notEmpty().withMessage("Card ID kiritilishi shart")
    .isNumeric().withMessage("Card ID son bo'lishi kerak"),
]