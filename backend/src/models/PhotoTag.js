const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const PhotoTag = sequelize.define('PhotoTag', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    photoId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Photos',
        key: 'id'
      }
    },
    tagId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Tags',
        key: 'id'
      }
    }
  }, {
    timestamps: false,
    indexes: [
      {
        unique: true,
        fields: ['photoId', 'tagId']
      }
    ]
  });

  return PhotoTag;
};
