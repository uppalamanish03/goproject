import React, { useState } from "react";
import "./pointstable.css";

const ImageDisplay = () => {
  // Default image and images based on years
  const defaultImage = "/points/p2008.png"; // Default image path
  const imagesByYear = {
    2008: "/points/p2008.png",
    2009: "/points/p2009.png",
    2010: "/points/p2010.png",
    2011: "/points/p2011.png",
    2012: "/points/p2012.png",
    2013: "/points/p2013.png",
    2014: "/points/p2014.png",
    2015: "/points/p2015.png",
    2016: "/points/p2016.png",
    2017: "/points/p2017.png",
    2018: "/points/p2018.png",
    2019: "/points/p2019.png",
    2020: "/points/p2020.png",
    2021: "/points/p2021.png",
    2022: "/points/p2022.png",
    2023: "/points/p2023.png",
    2024: "/points/p2024.png",
  };

  // Winner and Runner-up based on year
  const winnerAndRunnerUp = {
    2008: { winner: "RAJASTHAN ROYALS", runnerUp: "CHENNAI SUPER KINGS" },
    2009: { winner: "DECCAN CHARGERS", runnerUp: "ROYAL CHALLENGERS BENGALURU" },
    2010: { winner: "CHENNAI SUPER KINGS", runnerUp: "MUMBAI INDIANS" },
    2011: { winner: "CHENNAI SUPER KINGS", runnerUp: "ROYAL CHALLENGERS BENGALURU" },
    2012: { winner: "KOLKATA KNIGHT RIDERS", runnerUp: "CHENNAI SUPER KINGS" },
    2013: { winner: "MUMBAI INDIANS", runnerUp: "CHENNAI SUPER KINGS" },
    2014: { winner: "KOLKATA KNIGHT RIDERS", runnerUp: "PUNJAB KINGS" },
    2015: { winner: "MUMBAI INDIANS", runnerUp: "CHENNAI SUPER KINGS" },
    2016: { winner: "SUNRISERS HYDERABAD", runnerUp: "ROYAL CHALLENGERS BENGALURU" },
    2017: { winner: "MUMBAI INDIANS", runnerUp: "RISING PUNE SUPERGIANTS" },
    2018: { winner: "CHENNAI SUPER KINGS", runnerUp: "SUNRISERS HYDERABAD" },
    2019: { winner: "MUMBAI INDIANS", runnerUp: "CHENNAI SUPER KINGS" },
    2020: { winner: "MUMBAI INDIANS", runnerUp: "DELHI CAPITALS" },
    2021: { winner: "CHENNAI SUPER KINGS", runnerUp: "KOLKATA KNIGHT RIDERS" },
    2022: { winner: "GUJARAT TITANS", runnerUp: "RAJASTHAN ROYALS" },
    2023: { winner: "CHENNAI SUPER KINGS", runnerUp: "GUJARAT TITANS" },
    2024: { winner: "KOLKATA KNIGHT RIDERS", runnerUp: "SUNRISERS HYDERABAD" },
  };

  const yearText = {
    2008: "DLF IPL (season 1)",
    2009: "DLF IPL (season 2)",
    2010: "DLF IPL (season 3)",
    2011: "DLF IPL (season 4)",
    2012: "DLF IPL (season 5)",
    2013: "PEPSI IPL (season 6)",
    2014: "PEPSI IPL (season 7)",
    2015: "PEPSI IPL (season 8)",
    2016: "VIVO IPL (season 9)",
    2017: "VIVO IPL (season 10)",
    2018: "VIVO IPL (season 11)",
    2019: "VIVO IPL (season 12)",
    2020: "DREAM 11 IPL (season 13)",
    2021: "VIVO IPL (season 14)",
    2022: "TATA IPL (season 15)",
    2023: "TATA IPL (season 16)",
    2024: "TATA IPL (season 17)",
  };

  const [selectedYear, setSelectedYear] = useState(2024);
  const [image, setImage] = useState(defaultImage);
  const [winner, setWinner] = useState(winnerAndRunnerUp[2024].winner);
  const [runnerUp, setRunnerUp] = useState(winnerAndRunnerUp[2024].runnerUp);
  const [additionalText, setAdditionalText] = useState(yearText[2024]);

  const handleYearChange = (e) => {
    const year = e.target.value;
    setSelectedYear(year);

    if (year && imagesByYear[year]) {
      setImage(imagesByYear[year]);
      setWinner(winnerAndRunnerUp[year].winner);
      setRunnerUp(winnerAndRunnerUp[year].runnerUp);
      setAdditionalText(yearText[year]);
    } else {
      setImage(defaultImage);
      setWinner(winnerAndRunnerUp[2024].winner);
      setRunnerUp(winnerAndRunnerUp[2024].runnerUp);
      setAdditionalText(yearText[2024]);
    }
  };

  return (
    <div className="image-display-container">
      <div className="dropdown-container">
        <select
          className="year-dropdown"
          value={selectedYear || ""}
          onChange={handleYearChange}
        >
          <option value="" disabled>
            Select Season
          </option>
          {Object.keys(imagesByYear)
            .sort((a, b) => b - a)
            .map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
        </select>

        <div className="year-text">
          <p>{additionalText}</p>
        </div>

        <div className="results-container">
          <div className="result-item">
            <strong>Winner:</strong> {winner}
          </div>
          <div className="result-item">
            <strong>Runner-up:</strong> {runnerUp}
          </div>
        </div>
      </div>

      <div className="image-container">
        <img
          src={image}
          alt={`Image for ${selectedYear || "default"}`}
          className="displayed-image"
        />
      </div>
    </div>
  );
};

export default ImageDisplay;
