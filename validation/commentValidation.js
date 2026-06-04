const { body } = require("express-validator")

exports.commentValidation = [
  body("text")
    .notEmpty().withMessage("Izoh matni kiritilishi shart")
    .isLength({ min: 2 }).withMessage("Izoh kamida 2 ta belgi bo'lishi kerak"),

  body("cardId")
    .notEmpty().withMessage("Card ID kiritilishi shart")
    .isNumeric().withMessage("Card ID son bo'lishi kerak"),
]