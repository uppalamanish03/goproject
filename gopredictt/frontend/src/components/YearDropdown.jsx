import React, { useState } from "react";

const YearDropdown = ({ selectedYear, setSelectedYear }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleYearChange = (year) => {
    setSelectedYear(year);
    console.log(`Selected Year: ${year}`);
  };

  return (
    <div
      className="year-dropdown"
      onMouseEnter={() => setIsHovered(true)} // Show menu on hover
      onMouseLeave={() => setIsHovered(false)} // Hide menu when not hovered
    >
      <div className="dropdown">
        <div className="dropdown-button">Season {selectedYear}</div>
        {isHovered && (
          <ul className="dropdown-menu">
            {Array.from({ length: 16}, (_, i) => 2023 - i).map((year) => (
              <li
                key={year}
                onClick={() => handleYearChange(year)}
                className={year === selectedYear ? "active" : ""}
              >
                Season {year}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default YearDropdown;
