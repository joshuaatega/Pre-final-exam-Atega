const { ForeignKeyConstraintError } = require("sequelize");

module.exports = (sequelize, DataType) => {
  const User = sequelize.define("player", {
    match_id: {
      type: DataType.STRING,
      allowNull: false,
    },
    home_team_id: {
      type: DataType.STRING,
      allowNull: false,
    },
    away_team_id: {
      type: DataType.STRING,
      allowNull: false,
    },
    scheduled_date: {
      type: DataType.STRING,
      allowNull: false,
    },
    location: {
      type: DataType.STRING,
      allowNull: false,
    },
    home_score: {
      type: DataType.STRING,
      allowNull: false,
    },
    away_score: {
      type: DataType.STRING,
      allowNull: false,
    },
    winner_id: {
      type: DataType.STRING,
      allowNull: false,
    },
  });
};
