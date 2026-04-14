const express = require('express');
const router = express.Router();
const photoController = require('../controllers/photoController');
const authMiddleware = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', photoController.getAllPhotos);
router.get('/user', authMiddleware, photoController.getUserPhotos);
router.get('/user/photos', authMiddleware, photoController.getUserPhotos);
router.get('/:id', photoController.getPhoto);

// Protected routes
router.post('/upload', authMiddleware, upload.single('photo'), photoController.uploadPhoto);
router.delete('/:id', authMiddleware, photoController.deletePhoto);

module.exports = router;
