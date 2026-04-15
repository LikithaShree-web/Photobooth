const { Op } = require('sequelize');
const Follower = require('../models/Follower');
const User = require('../models/User');

// Discover users
exports.discoverUsers = async (req, res) => {
  try {
    const currentUserId = req.user.id;
    const following = await Follower.findAll({
      where: { followerId: currentUserId }
    });
    const followingIds = following.map(f => f.followingId);

    const users = await User.findAll({
      where: {
        id: {
          [Op.ne]: currentUserId
        }
      },
      attributes: ['id', 'username', 'email'],
      include: [{
        model: require('../models/UserProfile'),
        as: 'UserProfile',
        attributes: ['fullName']
      }]
    });

    const discover = users.map(user => ({
      id: user.id,
      username: user.username,
      email: user.email,
      fullName: user.UserProfile?.fullName || '',
      isFollowing: followingIds.includes(user.id)
    }));

    res.json(discover);
  } catch (error) {
    res.status(500).json({ error: 'Failed to discover users', message: error.message });
  }
};

// Follow user
exports.followUser = async (req, res) => {
  try {
    const followerId = req.user.id;
    const followingId = req.params.userId;

    if (followerId === followingId) {
      return res.status(400).json({ error: 'Cannot follow yourself' });
    }

    const user = await User.findByPk(followingId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const existing = await Follower.findOne({ where: { followerId, followingId } });
    if (existing) {
      return res.status(400).json({ error: 'Already following this user' });
    }

    await Follower.create({ followerId, followingId });
    res.json({ message: 'User followed' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to follow user', message: error.message });
  }
};

// Unfollow user
exports.unfollowUser = async (req, res) => {
  try {
    const followerId = req.user.id;
    const followingId = req.params.userId;

    await Follower.destroy({ where: { followerId, followingId } });
    res.json({ message: 'User unfollowed' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to unfollow user', message: error.message });
  }
};

// Remove follower
exports.removeFollower = async (req, res) => {
  try {
    const followingId = req.user.id; // The current user
    const followerId = req.params.followerId; // The follower to remove

    await Follower.destroy({ where: { followerId, followingId } });
    res.json({ message: 'Follower removed' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove follower', message: error.message });
  }
};

// Get followers
exports.getFollowers = async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log('Getting followers for userId:', userId);
    const followers = await Follower.findAll({
      where: { followingId: userId },
      include: [{
        model: User,
        as: 'followerUser',
        attributes: ['id', 'username', 'email'],
        include: [{
          model: require('../models/UserProfile'),
          as: 'UserProfile',
          attributes: ['fullName']
        }],
        required: false
      }]
    });

    console.log('Found followers:', followers.length);
    res.json(followers);
  } catch (error) {
    console.error('Error fetching followers:', error);
    res.status(500).json({ error: 'Failed to fetch followers', message: error.message });
  }
};

// Get following
exports.getFollowing = async (req, res) => {
  try {
    const userId = req.params.userId;
    const following = await Follower.findAll({
      where: { followerId: userId },
      include: [{
        model: User,
        as: 'followingUser',
        attributes: ['id', 'username', 'email'],
        required: false,
        include: [{
          model: require('../models/UserProfile'),
          as: 'UserProfile',
          attributes: ['fullName']
        }]
      }]
    });

    res.json(following);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch following', message: error.message });
  }
};

// Get followers count
exports.getFollowersCount = async (req, res) => {
  try {
    const userId = req.params.userId;
    const count = await Follower.count({ where: { followingId: userId } });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch followers count', message: error.message });
  }
};
