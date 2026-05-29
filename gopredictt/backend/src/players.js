const express = require('express');
const router = express.Router();
const Player = require('../models/player'); // Adjust the path to your Player model

// Define the route
router.get('/:team/year/:year', async (req, res) => {
    try {
        // Extract path parameters
        const { team, year } = req.params;

        // Query the database for players from the specified team and year
        const players = await Player.find(
            { team, Year: year },
            {
                position: 1,
                team: 1,
                Year: 1,
                Player_Name: 1,
                Highest_Score: 1,
                Batting_Average: 1,
                Batting_Strike_Rate: 1,
                Runs_Scored:1,
                Stumpings:1,
                Matches_Bowled:1,
                Economy_Rate: 1,
                Wickets_Taken: 1,
                _id: 0 // Exclude the `_id` field
            }
        );

        // If no players are found, send a 404 response
        if (!players.length) {
            return res.status(404).json({ message: `No players found for team ${team} in year ${year}` });
        }

        // Group players by position
        const groupedPlayers = players.reduce(
            (acc, player) => {
                const position = player.position;
                if (position === 'WK') acc.WicketKeepers.push(player);
                else if (position === 'BAT') acc.Batsmen.push(player);
                else if (position === 'AR') acc.AllRounders.push(player);
                else if (position === 'BALL') acc.Bowlers.push(player);
                return acc;
            },
            { WicketKeepers: [], Batsmen: [], AllRounders: [], Bowlers: [] }
        );

        // Send the grouped player details as the response
        res.status(200).json(groupedPlayers);
    } catch (error) {
        // Log and handle server errors
        console.error('Error fetching players:', error.message);
        res.status(500).json({ message: 'An error occurred while fetching players' });
    }
});

module.exports = router;
