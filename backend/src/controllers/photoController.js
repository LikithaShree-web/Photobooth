const Photo = require('../models/Photo');
const path = require('path');
const fs = require('fs');

// Upload photo
exports.uploadPhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const photo = await Photo.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      filePath: `/uploads/${req.file.filename}`,
      fileSize: req.file.size,
      mimeType: req.file.mimetype,
      userId: req.user ? req.user.id : null,
      description: req.body.description || ''
    });

    res.status(201).json({
      message: 'Photo uploaded successfully',
      photo: photo
    });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed', message: error.message });
  }
};

// Get all photos
exports.getAllPhotos = async (req, res) => {
  try {
    const photos = await Photo.findAll({
      where: { isPublic: true },
      order: [['uploadedAt', 'DESC']]
    });
    res.json(photos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch photos', message: error.message });
  }
};

// Get user's photos
exports.getUserPhotos = async (req, res) => {
  try {
    const userId = req.user.id;
    const photos = await Photo.findAll({
      where: { userId: userId },
      order: [['uploadedAt', 'DESC']]
    });
    res.json(photos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch photos', message: error.message });
  }
};

// Get single photo
exports.getPhoto = async (req, res) => {
  try {
    const photo = await Photo.findByPk(req.params.id);
    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }
    res.json(photo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch photo', message: error.message });
  }
};

// Delete photo
exports.deletePhoto = async (req, res) => {
  try {
    const photo = await Photo.findByPk(req.params.id);
    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }

    // Check authorization
    if (photo.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this photo' });
    }

    // Delete file from filesystem
    const filePath = path.join(__dirname, '../../uploads', path.basename(photo.filename));
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await photo.destroy();
    res.json({ message: 'Photo deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete photo', message: error.message });
  }
};
