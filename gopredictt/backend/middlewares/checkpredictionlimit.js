const User = require('../models/User'); // Ensure the path to the User model is correct

const checkPredictionLimit = async (req, res, next) => {
  try {
    const userId = req.user.id; // `req.user` must contain the user's ID
    const user = await User.findById(userId); // Find user by ID in MongoDB

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // Reset predictions if the last reset date is before the start of the day
    if (user.resetDate < startOfDay) {
      user.predictionsToday = 0; // Reset daily predictions
      user.resetDate = now; // Update reset timestamp
    }

    // Check if the user has reached the daily prediction limit
    if (user.predictionsToday >= 100) {
      return res.status(429).json({ message: 'Prediction limit reached for today.' });
    }

    // Increment predictions for the day
    user.predictionsToday += 1;
    await user.save(); // Save updated user data to the database

    next(); // Proceed to the next middleware or route handler
  } catch (error) {
    console.error('Error in prediction limit middleware:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = checkPredictionLimit;
