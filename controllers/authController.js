const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

exports.registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    const oldUser = await User.findOne({
      where: { email }
    })

    if (oldUser) {
      return res.status(400).json({
        message: "USER ALREADY EXISTS"
      })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const role = email === "admin@gmail.com"
      ? "admin"
      : "user"

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    })

    res.status(201).json({
      message: "REGISTER SUCCESS",
      user
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}

exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({
      where: { email }
    })

    if (!user) {
      return res.status(404).json({
        message: "USER NOT FOUND"
      })
    }

    const checkPassword = await bcrypt.compare(
      password,
      user.password
    )

    if (!checkPassword) {
      return res.status(400).json({
        message: "WRONG PASSWORD"
      })
    }

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    )

    res.status(200).json({
      message: "LOGIN SUCCESS",
      token,
      user
    })

  } catch (error) {
    res.status(500).json({
      message: error.message
    })
  }
}