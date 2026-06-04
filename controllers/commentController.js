const Comment = require("../models/Comment")

exports.addComment = async (req, res) => {
  try {
    const comment = await Comment.create({
      ...req.body,
      userId: req.user.id,
    })
    res.status(201).json(comment)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.findAll()
    res.json(comments)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

exports.deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findByPk(req.params.id)
    if (!comment) {
      return res.status(404).json({ message: "COMMENT NOT FOUND" })
    }
    await comment.destroy()
    res.json({ message: "COMMENT DELETED" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}