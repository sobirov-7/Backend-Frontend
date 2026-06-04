const { DataTypes } = require("sequelize");

const sequelize = require("../configs/database");

const Like = sequelize.define("Like", {

  cardId: {
    type: DataTypes.INTEGER,
  },

  userId: {
    type: DataTypes.INTEGER,
  },

});

module.exports = Like;