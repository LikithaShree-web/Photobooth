const Album = require('../models/Album');
const Photo = require('../models/Photo');

// Get all user albums
exports.getUserAlbums = async (req, res) => {
  try {
    const userId = req.user.id;
    const albums = await Album.findAll({
      where: { userId },
      order: [['createdAt', 'DESC']]
    });

    res.json(albums);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch albums', message: error.message });
  }
};

// Create album
exports.createAlbum = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, description, isPublic } = req.body;

    if (!name || name.trim() === '') {
      return res.status(400).json({ error: 'Album name is required' });
    }

    const album = await Album.create({
      userId,
      name: name.trim(),
      description: description || '',
      isPublic: isPublic || false
    });

    res.status(201).json({ message: 'Album created', album });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create album', message: error.message });
  }
};

// Get single album
exports.getAlbum = async (req, res) => {
  try {
    const albumId = req.params.id;
    const album = await Album.findByPk(albumId);

    if (!album) {
      return res.status(404).json({ error: 'Album not found' });
    }

    const photos = await Photo.findAll({
      where: { albumId }
    });

    res.json({ album, photos });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch album', message: error.message });
  }
};

// Update album
exports.updateAlbum = async (req, res) => {
  try {
    const albumId = req.params.id;
    const userId = req.user.id;
    const { name, description, isPublic } = req.body;

    const album = await Album.findByPk(albumId);
    if (!album) {
      return res.status(404).json({ error: 'Album not found' });
    }

    if (album.userId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to update this album' });
    }

    if (name) album.name = name;
    if (description) album.description = description;
    if (isPublic !== undefined) album.isPublic = isPublic;

    await album.save();
    res.json({ message: 'Album updated', album });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update album', message: error.message });
  }
};

// Delete album
exports.deleteAlbum = async (req, res) => {
  try {
    const albumId = req.params.id;
    const userId = req.user.id;

    const album = await Album.findByPk(albumId);
    if (!album) {
      return res.status(404).json({ error: 'Album not found' });
    }

    if (album.userId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this album' });
    }

    await album.destroy();
    res.json({ message: 'Album deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete album', message: error.message });
  }
};
