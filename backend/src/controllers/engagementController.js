const PhotoLike = require('../models/PhotoLike');
const PhotoComment = require('../models/PhotoComment');
const Photo = require('../models/Photo');
const User = require('../models/User');

// Get photo likes count
exports.getLikesCount = async (req, res) => {
  try {
    const photoId = req.params.photoId;
    const count = await PhotoLike.count({ where: { photoId } });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch likes count', message: error.message });
  }
};

// Like a photo
exports.likePhoto = async (req, res) => {
  try {
    const photoId = req.params.photoId;
    const userId = req.user.id;

    const existing = await PhotoLike.findOne({ where: { photoId, userId } });
    if (existing) {
      return res.status(400).json({ error: 'Already liked this photo' });
    }

    await PhotoLike.create({ photoId, userId });
    const count = await PhotoLike.count({ where: { photoId } });

    res.json({ message: 'Photo liked', count });
  } catch (error) {
    res.status(500).json({ error: 'Failed to like photo', message: error.message });
  }
};

// Unlike a photo
exports.unlikePhoto = async (req, res) => {
  try {
    const photoId = req.params.photoId;
    const userId = req.user.id;

    await PhotoLike.destroy({ where: { photoId, userId } });
    const count = await PhotoLike.count({ where: { photoId } });

    res.json({ message: 'Photo unliked', count });
  } catch (error) {
    res.status(500).json({ error: 'Failed to unlike photo', message: error.message });
  }
};

// Get photo comments
exports.getComments = async (req, res) => {
  try {
    const photoId = req.params.photoId;
    const comments = await PhotoComment.findAll({
      where: { photoId },
      include: [{
        model: User,
        attributes: ['id', 'username', 'email'],
        required: false
      }],
      order: [['createdAt', 'DESC']]
    });

    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch comments', message: error.message });
  }
};

// Add comment
exports.addComment = async (req, res) => {
  try {
    const photoId = req.params.photoId;
    const userId = req.user.id;
    const { comment } = req.body;

    if (!comment || comment.trim() === '') {
      return res.status(400).json({ error: 'Comment cannot be empty' });
    }

    const newComment = await PhotoComment.create({
      photoId,
      userId,
      comment: comment.trim()
    });

    const commentWithUser = await PhotoComment.findByPk(newComment.id, {
      include: [{
        model: User,
        attributes: ['id', 'username', 'email'],
        required: false
      }]
    });

    res.status(201).json({ message: 'Comment added', comment: commentWithUser });
  } catch (error) {
    res.status(500).json({ error: 'Failed to add comment', message: error.message });
  }
};

// Delete comment
exports.deleteComment = async (req, res) => {
  try {
    const commentId = req.params.commentId;
    const userId = req.user.id;

    const comment = await PhotoComment.findByPk(commentId);
    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    if (comment.userId !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to delete this comment' });
    }

    await comment.destroy();
    res.json({ message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete comment', message: error.message });
  }
};
