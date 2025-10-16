module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define("Team", {
    team_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Team.associate = (models) => {
    Team.hasMany(models.Player, {
      foreignKey: "team",
      as: "players",
    });
  };
  return User;
};
