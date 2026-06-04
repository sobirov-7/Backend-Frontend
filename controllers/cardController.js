const Card = require("../models/Card");

exports.postCard = async (req, res) => {

  try {

    const card = await Card.create({
      ...req.body,
      userId: req.user.id,
    });

    res.status(201).json(card);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

exports.getCards = async (req, res) => {

  try {

    const cards = await Card.findAll();

    res.json(cards);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

exports.updateCard = async (req, res) => {

  try {

    const card = await Card.findByPk(req.params.id);

    if (!card) {
      return res.status(404).json({
        message: "CARD NOT FOUND",
      });
    }

    await card.update(req.body);

    res.json(card);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

exports.deleteCard = async (req, res) => {

  try {

    const card = await Card.findByPk(req.params.id);

    if (!card) {
      return res.status(404).json({
        message: "CARD NOT FOUND",
      });
    }

    await card.destroy();

    res.json({
      message: "CARD DELETED",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};