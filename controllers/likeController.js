const Like = require("../models/Like");

exports.postLike = async (req, res) => {

  try {

    const like = await Like.create({
      ...req.body,
      userId: req.user.id,
    });

    res.status(201).json(like);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

exports.getLikes = async (req, res) => {

  try {

    const likes = await Like.findAll();

    res.json(likes);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

exports.deleteLike = async (req, res) => {

  try {

    const like = await Like.findByPk(req.params.id);

    if (!like) {

      return res.status(404).json({
        message: "LIKE NOT FOUND",
      });

    }

    await like.destroy();

    res.json({
      message: "LIKE DELETED",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};