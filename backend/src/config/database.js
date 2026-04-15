const mysql = require('mysql2/promise');
const { Sequelize } = require('sequelize');

const DB_NAME = process.env.DB_NAME || 'photobooth';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_PORT = process.env.DB_PORT || 3306;

const ensureDatabase = async () => {
  const connection = await mysql.createConnection({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD
  });

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
  await connection.end();
};

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'mysql',
  logging: false
});

const connectDB = async () => {
  try {
    await ensureDatabase();
    await sequelize.authenticate();
    console.log('✓ MySQL connected successfully');

    // Import all models
    const User = require('../models/User');
    const Photo = require('../models/Photo');
    const UserProfile = require('../models/UserProfile');
    const Album = require('../models/Album');
    const PhotoComment = require('../models/PhotoComment');
    const PhotoLike = require('../models/PhotoLike');
    const Tag = require('../models/Tag');
    const PhotoTagFactory = require('../models/PhotoTag');
    const PhotoTag = PhotoTagFactory(sequelize);
    const Follower = require('../models/Follower');
    const Notification = require('../models/Notification');

    // Define associations
    User.hasMany(Photo, { foreignKey: 'userId' });
    Photo.belongsTo(User, { foreignKey: 'userId' });

    User.hasOne(UserProfile, { foreignKey: 'userId' });
    UserProfile.belongsTo(User, { foreignKey: 'userId' });

    User.hasMany(Album, { foreignKey: 'userId' });
    Album.belongsTo(User, { foreignKey: 'userId' });

    Photo.hasMany(PhotoComment, { foreignKey: 'photoId' });
    PhotoComment.belongsTo(Photo, { foreignKey: 'photoId' });

    User.hasMany(PhotoComment, { foreignKey: 'userId' });
    PhotoComment.belongsTo(User, { foreignKey: 'userId' });

    Photo.hasMany(PhotoLike, { foreignKey: 'photoId' });
    PhotoLike.belongsTo(Photo, { foreignKey: 'photoId' });

    User.hasMany(PhotoLike, { foreignKey: 'userId' });
    PhotoLike.belongsTo(User, { foreignKey: 'userId' });

    Photo.hasMany(PhotoTag, { foreignKey: 'photoId' });
    PhotoTag.belongsTo(Photo, { foreignKey: 'photoId' });

    Tag.hasMany(PhotoTag, { foreignKey: 'tagId' });
    PhotoTag.belongsTo(Tag, { foreignKey: 'tagId' });

    User.hasMany(Follower, { foreignKey: 'followerId', as: 'following' });
    User.hasMany(Follower, { foreignKey: 'followingId', as: 'followers' });
    Follower.belongsTo(User, { foreignKey: 'followerId', as: 'followerUser' });
    Follower.belongsTo(User, { foreignKey: 'followingId', as: 'followingUser' });

    User.hasMany(Notification, { foreignKey: 'userId' });
    Notification.belongsTo(User, { foreignKey: 'userId' });

    // Sync models with database
    await sequelize.sync({ alter: true });
    console.log('✓ Database models synced');
  } catch (error) {
    console.error('✗ MySQL connection error:', error.message);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };