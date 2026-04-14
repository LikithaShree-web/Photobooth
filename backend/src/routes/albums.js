const express = require('express');
const router = express.Router();
const albumController = require('../controllers/albumController');
const authMiddleware = require('../middleware/auth');

// Albums
router.get('/', authMiddleware, albumController.getUserAlbums);
router.post('/', authMiddleware, albumController.createAlbum);
router.get('/:id', albumController.getAlbum);
router.put('/:id', authMiddleware, albumController.updateAlbum);
router.delete('/:id', authMiddleware, albumController.deleteAlbum);

module.exports = router;
