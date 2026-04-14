const User = require('../models/User');
const Photo = require('../models/Photo');
const Album = require('../models/Album');
const { sequelize } = require('../config/database');

// Get database statistics
exports.getStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalPhotos = await Photo.count();
    const publicPhotos = await Photo.count({ where: { isPublic: true } });
    
    res.json({
      totalUsers,
      totalPhotos,
      publicPhotos,
      privatePhotos: totalPhotos - publicPhotos
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch stats', message: error.message });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'username', 'email', 'createdAt'],
      order: [['createdAt', 'DESC']]
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users', message: error.message });
  }
};

// Get all photos with user info
exports.getAllPhotos = async (req, res) => {
  try {
    const photos = await Photo.findAll({
      include: [{
        model: User,
        attributes: ['id', 'username', 'email'],
        required: false
      }],
      order: [['uploadedAt', 'DESC']]
    });
    res.json(photos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch photos', message: error.message });
  }
};

// Get all albums
exports.getAllAlbums = async (req, res) => {
  try {
    const albums = await Album.findAll({
      include: [{
        model: User,
        attributes: ['id', 'username'],
        required: false
      }],
      order: [['createdAt', 'DESC']]
    });
    res.json(albums);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch albums', message: error.message });
  }
};

// Delete album
exports.deleteAlbum = async (req, res) => {
  try {
    const album = await Album.findByPk(req.params.id);
    if (!album) {
      return res.status(404).json({ error: 'Album not found' });
    }

    await album.destroy();
    res.json({ message: 'Album deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete album', message: error.message });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Delete all photos belonging to user first
    await Photo.destroy({ where: { userId: req.params.id } });
    
    // Delete user
    await user.destroy();
    res.json({ message: 'User and associated photos deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user', message: error.message });
  }
};

// Delete photo
exports.deletePhoto = async (req, res) => {
  try {
    const photo = await Photo.findByPk(req.params.id);
    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }
    
    await photo.destroy();
    res.json({ message: 'Photo deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete photo', message: error.message });
  }
};

// Toggle photo public status
exports.togglePhotoPublic = async (req, res) => {
  try {
    const photo = await Photo.findByPk(req.params.id);
    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }
    
    photo.isPublic = !photo.isPublic;
    await photo.save();
    res.json({ message: 'Photo visibility toggled', photo });
  } catch (error) {
    res.status(500).json({ error: 'Failed to toggle photo', message: error.message });
  }
};
