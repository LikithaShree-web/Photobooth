const express = require('express');
const router = express.Router();
const socialController = require('../controllers/socialController');
const authMiddleware = require('../middleware/auth');

// Follow/Unfollow
router.post('/:userId/follow', authMiddleware, socialController.followUser);
router.post('/:userId/unfollow', authMiddleware, socialController.unfollowUser);
router.delete('/:userId/follow', authMiddleware, socialController.unfollowUser);

// Remove follower
router.delete('/followers/:followerId', authMiddleware, socialController.removeFollower);

// Discover users
router.get('/discover', authMiddleware, socialController.discoverUsers);

// Get followers and following
router.get('/:userId/followers', socialController.getFollowers);
router.get('/:userId/following', socialController.getFollowing);
router.get('/:userId/followers/count', socialController.getFollowersCount);

module.exports = router;
