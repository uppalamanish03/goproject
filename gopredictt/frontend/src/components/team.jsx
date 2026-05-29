import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import "./Team.css";
import YearDropdown from "./YearDropdown";

const iplTeams = {
  CSK: { name: "Chennai Super Kings", color: ["#ffcc00", "#ff6600"] },
  MI: { name: "Mumbai Indians", color: ["#003b5c", "#006db6"] },
  RCB: { name: "Royal Challengers Bangalore", color: ["#ff0000", "#ff4b5c"] },
  KKR: { name: "Kolkata Knight Riders", color: ["#6a0dad", "#9b4d96"] },
  DC: { name: "Delhi Capitals", color: ["#1a237e", "#1976d2"] },
  SRH: { name: "Sunrisers Hyderabad", color: ["#ff7f00", "#ffcc00"] },
  RR: { name: "Rajasthan Royals", color: ["#f06292", "#ec407a"] },
  PBKS: { name: "Punjab Kings", color: ["#d32f2f", "#c62828"] },
  GT: { name: "Gujarat Titans", color: ["#0d47a1", "#1565c0"] },
  LSG: { name: "Lucknow Super Giants", color: ["#03a9f4", "#0288d1"] },
};

const PlayerCard = ({ player, teamName, stats }) => (
  <div className="card">
    <div className="image-box">
      <img
        src={`/players/${player.Player_Name}.png`}
        alt={player.Player_Name}
        className="card-img-top"
        style={{
          background: `linear-gradient(45deg, ${iplTeams[teamName]?.color[0]}, ${iplTeams[teamName]?.color[1]})`,
        }}
      />
    </div>
    <div className="stats">
      {stats.map((stat, index) => (
        <p key={index}>{stat}</p>
      ))}
    </div>
    <div className="card-body">
      <h5 className="card-title">{player.Player_Name}</h5>
    </div>
  </div>
);

const Team = () => {
  const { teamName, yearId } = useParams();
  const [players, setPlayers] = useState({
    WicketKeepers: [],
    Batsmen: [],
    AllRounders: [],
    Bowlers: [],
  });
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState(yearId || "2023");

  useEffect(() => {
    const fetchTeamData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/api/players/${teamName}/year/${selectedYear}`
        );
        if (!response.ok) throw new Error("Failed to fetch team data");
        const data = await response.json();
        setPlayers(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchTeamData();
  }, [teamName, selectedYear]);

  if (loading) {
    return <p>Loading players...</p>;
  }

  return (
    <div className="team-container">
      <div
        className="heading"
        style={{
          background: `linear-gradient(45deg, ${iplTeams[teamName]?.color[0]}, ${iplTeams[teamName]?.color[1]})`,
        }}
      >
        <h1 className="teamname">{iplTeams[teamName].name}</h1>
        <YearDropdown
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
        />
      </div>

      {/* Wicket Keepers */}
      <h2>Wicket Keepers</h2>
      <div id="wicketkeepers" className="section">
        <div className="card-deck">
          {players.WicketKeepers.map((player, index) => (
            <PlayerCard
              key={index}
              player={player}
              teamName={teamName}
              stats={[
                `Highest Score: ${player.Highest_Score}`,
                `Average: ${player.Batting_Average}`,
                `Strike Rate: ${player.Batting_Strike_Rate}`,
                `Stumpings: ${player.Stumpings}`,
              ]}
            />
          ))}
        </div>
      </div>

      {/* Batsmen */}
      <h2>Batsmen</h2>
      <div id="batsmen" className="section">
        <div className="card-deck">
          {players.Batsmen.map((player, index) => (
            <PlayerCard
              key={index}
              player={player}
              teamName={teamName}
              stats={[
                `Highest Score: ${player.Highest_Score}`,
                `Average: ${player.Batting_Average}`,
                `Strike Rate: ${player.Batting_Strike_Rate}`,
                `Runs: ${player.Runs_Scored}`,
              ]}
            />
          ))}
        </div>
      </div>

      {/* All-Rounders */}
      <h2>All-Rounders</h2>
      <div id="allrounders" className="section">
        <div className="card-deck">
          {players.AllRounders.map((player, index) => (
            <PlayerCard
              key={index}
              player={player}
              teamName={teamName}
              stats={[
                `Highest Score: ${player.Highest_Score}`,
                `Average: ${player.Batting_Average}`,
                `Strike Rate: ${player.Batting_Strike_Rate}`,
                `Runs: ${player.Runs_Scored}`,
                `Economy: ${player.Economy_Rate}`,
              ]}
            />
          ))}
        </div>
      </div>

      {/* Bowlers */}
      <h2>Bowlers</h2>
      <div id="bowlers" className="section">
        <div className="card-deck">
          {players.Bowlers.map((player, index) => (
            <PlayerCard
              key={index}
              player={player}
              teamName={teamName}
              stats={[
                `Matches: ${player.Matches_Bowled}`,
                `Economy: ${player.Economy_Rate}`,
                `Wickets: ${player.Wickets_Taken}`,
              ]}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;
