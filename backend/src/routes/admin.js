const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middleware/auth');

// Admin routes (all protected)
router.get('/stats', authMiddleware, adminController.getStats);
router.get('/users', authMiddleware, adminController.getAllUsers);
router.get('/photos', authMiddleware, adminController.getAllPhotos);
router.get('/albums', authMiddleware, adminController.getAllAlbums);
router.delete('/users/:id', authMiddleware, adminController.deleteUser);
router.delete('/photos/:id', authMiddleware, adminController.deletePhoto);
router.delete('/albums/:id', authMiddleware, adminController.deleteAlbum);
router.put('/photos/:id/toggle-public', authMiddleware, adminController.togglePhotoPublic);

module.exports = router;
