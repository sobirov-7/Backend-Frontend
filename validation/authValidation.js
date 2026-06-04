const { body } = require("express-validator")

exports.registerValidation = [
  body("name")
    .notEmpty().withMessage("Ism kiritilishi shart"),

  body("email")
    .notEmpty().withMessage("Email kiritilishi shart")
    .isEmail().withMessage("Email noto'g'ri formatda"),

  body("password")
    .notEmpty().withMessage("Parol kiritilishi shart")
    .isLength({ min: 4 }).withMessage("Parol kamida 4 ta belgi bo'lishi kerak"),
]

exports.loginValidation = [
  body("email")
    .notEmpty().withMessage("Email kiritilishi shart")
    .isEmail().withMessage("Email noto'g'ri formatda"),

  body("password")
    .notEmpty().withMessage("Parol kiritilishi shart"),
]