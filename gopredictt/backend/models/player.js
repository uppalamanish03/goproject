const mongoose = require('mongoose');

// Define the schema
const PlayerSchema = new mongoose.Schema({
    position: { type: String, required: true },
    team: { type: String, required: true },
    Year: { type: String, required: true },
    Player_Name: { type: String, required: true },
    Matches_Batted: { type: String, required: true },
    Not_Outs: { type: String, required: true },
    Runs_Scored: { type: String, required: true },
    Highest_Score: { type: String, required: true },
    Batting_Average: { type: String, required: true },
    Balls_Faced: { type: String, required: true },
    Batting_Strike_Rate: { type: String, required: true },
    Centuries: { type: String, required: true },
    Half_Centuries: { type: String, required: true },
    Fours: { type: String, required: true },
    Sixes: { type: String, required: true },
    Catches_Taken: { type: String, required: true },
    Stumpings: { type: String, required: true },
    Matches_Bowled: { type: String, required: true },
    Balls_Bowled: { type: String, required: true },
    Runs_Conceded: { type: String, required: true },
    Wickets_Taken: { type: String, required: true },
    Best_Bowling_Match: { type: String, required: true },
    Bowling_Average: { type: String, required: true },
    Economy_Rate: { type: String, required: true },
    Bowling_Strike_Rate: { type: String, required: true },
    Four_Wicket_Hauls: { type: String, required: true },
    Five_Wicket_Hauls: { type: String, required: true }
});

// Create the model
const Player = mongoose.model('Player', PlayerSchema);

module.exports = Player;
