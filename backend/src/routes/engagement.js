const express = require('express');
const router = express.Router();
const engagementController = require('../controllers/engagementController');
const authMiddleware = require('../middleware/auth');

// Likes
router.get('/:photoId/likes/count', engagementController.getLikesCount);
router.post('/:photoId/likes', authMiddleware, engagementController.likePhoto);
router.delete('/:photoId/likes', authMiddleware, engagementController.unlikePhoto);

// Comments
router.get('/:photoId/comments', engagementController.getComments);
router.post('/:photoId/comments', authMiddleware, engagementController.addComment);
router.delete('/comments/:commentId', authMiddleware, engagementController.deleteComment);

module.exports = router;
