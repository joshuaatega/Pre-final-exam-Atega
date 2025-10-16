module.exports = (sequelize, DataType) => {
  const User = sequelize.define("player", {
    player_id: {
      type: DataType.STRING,
      allowNull: false,
    },
    name: {
      type: DataType.STRING,
      allowNull: false,
    },
    team_id: {
      type: DataType.STRING,
      allowNull: false,
    },
    postion: {
      type: DataType.STRING,
      allowNull: false,
    },
  });
};
