import React from "react";
import { Link } from "react-router-dom"; // Import Link for navigation
import "./TeamsGrid.css";

const teams = [
  {
    name: "Chennai Super Kings",
    img: "/gridPics/csk.webp",
    trophies: [2010, 2011, 2018, 2021,2023],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/CSK",
  },
  {
    name: "Mumbai Indians",
    img: "/gridPics/MI.webp",
    trophies: [2013, 2015, 2017, 2019, 2020],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/MI",
  },
  {
    name: "Royal Challengers Bangalore",
    img: "/gridPics/RCB.png",
    trophies: [],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/RCB",
  },
  {
    name: "Kolkata Knight Riders",
    img: "/gridPics/KKR.jpg",
    trophies: [2012, 2014],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/KKR",
  },
  {
    name: "Sunrisers Hyderabad",
    img: "/gridPics/SRH.webp",
    trophies: [2016],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/SRH",
  },
  {
    name: "Rajasthan Royals",
    img: "/gridPics/RR.jpeg",
    trophies: [2008],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/RR",
  },
  {
    name: "Delhi Capitals",
    img: "/gridPics/DC.jpg",
    trophies: [],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/DC",
  },
  {
    name: "Punjab Kings",
    img: "/gridPics/PBKS.png",
    trophies: [],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/PBKS",
  },
  {
    name: "Gujarat Titans",
    img: "/gridPics/GT.jpg",
    trophies: [2022],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/GT",
  },
  {
    name: "Lucknow Super Giants",
    img: "/gridPics/LSG.jpg",
    trophies: [],
    trophyImg: "/gridPics/trophy.png",
    link: "/teams/LSG",
  },
];

const TeamsGrid = () => {
  return (
    <div className="teams-grid" >
      {teams.map((team, index) => (
        <Link to={team.link} key={index} className="team-card-link">
          <div className="team-card">
            <div className="image-container">
              <img src={team.img} alt={team.name} className="team-image" />
              <img src={team.trophyImg} alt="Trophy" className="trophy-image" />
            </div>
            <h3 className="team-name">{team.name}</h3>
            <p className="trophy-years">
              {team.trophies.length > 0
                ? `${team.trophies.join(", ")}`
                : "No IPL Wins"}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default TeamsGrid;
