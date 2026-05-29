const express = require('express');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const checkPredictionLimit = require('../middlewares/checkpredictionlimit');
const router = express.Router();

// Middleware to authenticate and verify token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authorization token required' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // Verify token
    req.user = decoded; // Attach user info to request
    next(); // Proceed to the next middleware
  } catch (error) {
    console.error('Invalid token:', error);
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
};

// Prediction route
router.post('/', authenticateToken, checkPredictionLimit, async (req, res) => {
  try {
    // Validate input data
    const { model,BattingTeam, BowlingTeam, Venue, current_Score, target, overs,TossWinner,TossDecision, current_wickets } = req.body;

    if (!BattingTeam || !BowlingTeam || !Venue || current_Score === undefined || target === undefined || overs === undefined || current_wickets === undefined) {
      return res.status(400).json({ message: 'Missing or invalid input data' });
    }

    // Prepare data for FastAPI
    const inputData = {
      model, // Include the selected model
      BattingTeam ,
      BowlingTeam,
      Venue,
      current_Score: parseFloat(current_Score),
      target: parseFloat(target),
      overs: parseFloat(overs),
      current_wickets: parseFloat(current_wickets),
      TossWinner,
      TossDecision,
      
    };


    // Send the request to the FastAPI backend
    const flaskUrl = process.env.FASTAPI_URL || 'http://localhost:8000/predict/';
    const fastApiResponse = await axios.post(flaskUrl, inputData);

    // Extract prediction result
    const prediction = fastApiResponse.data.prediction;

    // Generate an updated JWT token
    const updatedToken = jwt.sign(
      {
        id: req.user.id,
        name: req.user.name,
        predictions: (req.user.predictions || 0) + 1, // Increment prediction count
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' } // Token expiration time
    );

    // Send the prediction result and updated token back to the frontend
    res.json({ prediction, token: updatedToken });
  } catch (error) {
    if (error.response) {
      // Handle errors from FastAPI
      console.error('Error from FastAPI:', error.response.data);
      res.status(500).json({ message: 'Error from prediction service', details: error.response.data });
    } else {
      // Handle other errors (e.g., network issues)
      console.error('Error processing prediction:', error.message || error);
      res.status(500).json({ message: 'Failed to process prediction' });
    }
  }
});

module.exports = router;
