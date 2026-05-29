{/*
  import React, { useState } from 'react';
import './MatchForm.css'; // Import the CSS file

const MatchForm = () => {
  const [team1, setTeam1] = useState('');
  const [team2, setTeam2] = useState('');
  const [venue, setVenue] = useState('');
  const [tossWinner, setTossWinner] = useState('');
  const [opt, setOpt] = useState('bat'); // default option
  const [winner, setWinner] = useState(''); // State to hold the winner

  // Sample data for teams and venues
  const teams = [
    'SUNRISERS HYDERABAD', 'ROYAL CHALLENGERS BENGALURU', 'CHENNAI SUPER KINGS', 'RAJASTHAN ROYALS', 'KOLKATA KNIGHT RIDERS',
    'GUJARAT TITANS', 'DELHI CAPITALS', 'MUMBAI INDIANS', 'LUCKNOW SUPER GIANTS', 'PUNJAB KINGS'
  ];

  const venues = [
    'Wankhede Stadium - Mumbai, Maharashtra', 'Eden Gardens - Kolkata, West Bengal', 'M. A. Chidambaram Stadium (Chepauk) - Chennai, Tamil Nadu',
    'Feroz Shah Kotla Ground (Arun Jaitley Stadium) - Delhi', 'M. Chinnaswamy Stadium - Bengaluru, Karnataka',
    'Rajiv Gandhi International Cricket Stadium - Hyderabad, Telangana', 'Punjab Cricket Association IS Bindra Stadium - Mohali, Punjab',
    'Sardar Patel Stadium (Motera) - Ahmedabad, Gujarat', 'Sawai Mansingh Stadium - Jaipur, Rajasthan',
    'Dr. Y.S. Rajasekhara Reddy ACA-VDCA Cricket Stadium - Visakhapatnam, Andhra Pradesh', 
    'Shaheed Veer Narayan Singh International Stadium - Raipur, Chhattisgarh', 
    'Maharashtra Cricket Association Stadium - Pune, Maharashtra', 'Nehru Stadium - Kochi, Kerala',
    'Holkar Cricket Stadium - Indore, Madhya Pradesh'
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    const matchDetails = {
      team1,
      team2,
      venue,
      tossWinner,
      opt,
    };
    console.log(matchDetails); // You can handle the data as needed
    
    // Logic to determine winner (for simplicity, we'll just choose team1 as the winner)
    setWinner(`Winning Prediction: ${team1}`);

    // No reset of form values
  };

  return (
    <div>
      <h2 style={{ textAlign: 'center' }}>Match Details</h2> 
      <form onSubmit={handleSubmit} className="match-form">
        <div className="form-group">
          <label>
            Team 1:
            <select
              value={team1}
              onChange={(e) => {
                const selectedTeam = e.target.value;
                if (selectedTeam === team2) {
                  alert("Team 1 and Team 2 cannot be the same.");
                } else {
                  setTeam1(selectedTeam);
                  setTossWinner(selectedTeam); // Automatically set toss winner to selected team1
                }
              }}
              required
            >
              <option value="" disabled>Select Team 1</option>
              {teams.map((team, index) => (
                <option key={index} value={team}>{team}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="form-group">
          <label>
            Team 2:
            <select
              value={team2}
              onChange={(e) => {
                const selectedTeam = e.target.value;
                if (selectedTeam === team1) {
                  alert("Team 1 and Team 2 cannot be the same.");
                } else {
                  setTeam2(selectedTeam);
                  setTossWinner(selectedTeam); // Automatically set toss winner to selected team2
                }
              }}
              required
            >
              <option value="" disabled>Select Team 2</option>
              {teams.map((team, index) => (
                <option key={index} value={team}>{team}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="form-group">
          <label>
            Venue:
            <select
              className="select-venue" // Apply the new class here
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              required
            >
              <option value="" disabled>Select Venue</option>
              {venues.map((venue, index) => (
                <option key={index} value={venue}>{venue}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="form-group">
          <label>
            Toss Winner:
            <select
              value={tossWinner}
              onChange={(e) => setTossWinner(e.target.value)}
              required
            >
              <option value="" disabled>Select Toss Winner</option>
              <option value={team1} disabled={!team1}>{team1}</option>
              <option value={team2} disabled={!team2}>{team2}</option>
            </select>
          </label>
        </div>
        <div className="form-group">
          <label>
            Opt to:
            <select value={opt} onChange={(e) => setOpt(e.target.value)}>
              <option value="bat">Bat</option>
              <option value="bowl">Bowl</option>
            </select>
          </label>
        </div>
        <button type="submit">Get Prediction</button>
      </form>
      
      {winner && (
        <div style={{ marginTop: '20px', fontWeight: 'bold', textAlign: 'center' }}>
          {winner}
        </div>
      )}
    </div>
  );
};

// export default MatchForm;
// */}
// import React, { useState } from 'react';
// //import axios from 'axios'; // for sending requests to FastAPI
// import './MatchForm.css'; // Import the CSS file

// const MatchForm = () => {
//   const [team1, setTeam1] = useState('');
//   const [team2, setTeam2] = useState('');
//   const [venue, setVenue] = useState('');
//   const [tossWinner, setTossWinner] = useState('');
//   const [opt, setOpt] = useState('bat'); // default option
//   const [currentScore, setCurrentScore] = useState('');
//   const [target, setTarget] = useState('');
//   const [wicketsLeft, setWicketsLeft] = useState('');
//   const [winner, setWinner] = useState(''); // State to hold the winner
//   const [modelChoice, setModelChoice] = useState(1); // 1 for Model 1 (winner prediction), 2 for Model 2 (score prediction)

//   // Sample data for teams and venues
//   const teams = [
//     'Gujarat Titans', 'Rajasthan Royals', 'Lucknow Super Giants',
//        'Punjab Kings', 'Mumbai Indians', 'Royal Challengers Bangalore',
//        'Kolkata Knight Riders', 'Sunrisers Hyderabad', 'Delhi Capitals',
//        'Chennai Super Kings'
//   ];

//   const venues = [
//     'Narendra Modi Stadium, Ahmedabad', 'Eden Gardens, Kolkata',
//        'Wankhede Stadium, Mumbai', 'Brabourne Stadium, Mumbai',
//        'Dr DY Patil Sports Academy, Mumbai',
//        'Maharashtra Cricket Association Stadium, Pune',
//        'Dubai International Cricket Stadium', 'Sharjah Cricket Stadium',
//        'Zayed Cricket Stadium, Abu Dhabi', 'Arun Jaitley Stadium, Delhi',
//        'MA Chidambaram Stadium, Chepauk, Chennai', 'Sheikh Zayed Stadium',
//        'Rajiv Gandhi International Stadium',
//        'Dr. Y.S. Rajasekhara Reddy ACA-VDCA Cricket Stadium',
//        'MA Chidambaram Stadium',
//        'Punjab Cricket Association IS Bindra Stadium', 'Wankhede Stadium',
//        'M.Chinnaswamy Stadium', 'Arun Jaitley Stadium', 'Eden Gardens',
//        'Sawai Mansingh Stadium',
//        'Maharashtra Cricket Association Stadium',
//        'Holkar Cricket Stadium', 'M Chinnaswamy Stadium',
//        'Feroz Shah Kotla', 'Green Park',
//        'Punjab Cricket Association IS Bindra Stadium, Mohali',
//        'Rajiv Gandhi International Stadium, Uppal',
//        'Saurashtra Cricket Association Stadium',
//        'Shaheed Veer Narayan Singh International Stadium',
//        'JSCA International Stadium Complex', 'Brabourne Stadium',
//        'Punjab Cricket Association Stadium, Mohali',
//        'MA Chidambaram Stadium, Chepauk', 'Sardar Patel Stadium, Motera',
//        'Barabati Stadium', 'Himachal Pradesh Cricket Association Stadium',
//        'Subrata Roy Sahara Stadium', 'Dr DY Patil Sports Academy',
//        'Vidarbha Cricket Association Stadium, Jamtha',
//        'New Wanderers Stadium', 'SuperSport Park', 'Kingsmead',
//        'OUTsurance Oval', "St George's Park", 'De Beers Diamond Oval',
//        'Buffalo Park', 'Newlands'
//   ];

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (target < 0 || target > 756) {
//       alert("Target must be between 0 and 756.");
//       setTarget(''); // Clear only the target field
//       return;
//     }
//     if (currentScore < 0 || currentScore > target) {
//       alert("Current Score must be between 0 and the target score.");
//       setCurrentScore(''); // Clear only the currentScore field
//       return;
//     }
//     if (wicketsLeft < 0 || wicketsLeft > 10) {
//       alert("Wickets Left must be between 0 and 10.");
//       setWicketsLeft(''); // Clear only the wicketsLeft field
//       return;
//     }
  

//     // Prepare data for prediction based on selected model
//     const matchDetails = modelChoice === 1
//       ? {
//           model_choice: modelChoice,
//           team1,
//           team2,
//           venue,
//           current_score: currentScore,
//           target,
//           wickets_left: wicketsLeft,
//         }
//       : {
//           model_choice: modelChoice,
//           team1,
//           team2,
//           venue,
//           tossWinner,
//           opt,
//         };

//     //try {
//     //  const response = await axios.post('http://localhost:8000/predict', matchDetails);
//     //  setWinner(`Prediction: ${response.data.prediction}`); // Display prediction result
//     //} catch (error) {
//     //  console.error("Error predicting:", error);
//     //  setWinner("Error: Could not get prediction");
//     //}
//   };

//   return (
//     <div className="match-form-container">
//       <h2 className="form-title">Match Prediction</h2>
//       <form onSubmit={handleSubmit} className="match-form">
//         <div className="form-group">
//           <label htmlFor="modelChoice">Select Model:</label>
//           <select
//             id="modelChoice"
//             value={modelChoice}
//             onChange={(e) => setModelChoice(parseInt(e.target.value))}
//           >
//             <option value={1}>Winner Prediction (Model 1)</option>
//             <option value={2}>Score Prediction (Model 2)</option>
//           </select>
//         </div>

//         {/* Conditional form fields for Model 1 (Winner Prediction) */}
//         {modelChoice === 1 && (
//           <>
//             <div className="form-group">
//               <label htmlFor="team1">Team 1(Batting Team):</label>
//               <select
//                 id="team1"
//                 value={team1}
//                 onChange={(e) => {
//                   const selectedTeam = e.target.value;
//                   if (selectedTeam === team2) {
//                     alert("Team 1 and Team 2 cannot be the same.");
//                   } else {
//                     setTeam1(selectedTeam);
//                   }
//                 }}
//                 required
//               >
//                 <option value="" disabled>Select Team 1</option>
//                 {teams.map((team, index) => (
//                   <option key={index} value={team}>{team}</option>
//                 ))}
//               </select>
//             </div>
//             <div className="form-group">
//               <label htmlFor="team2">Team 2:</label>
//               <select
//                 id="team2"
//                 value={team2}
//                 onChange={(e) => {
//                   const selectedTeam = e.target.value;
//                   if (selectedTeam === team1) {
//                     alert("Team 1 and Team 2 cannot be the same.");
//                   } else {
//                     setTeam2(selectedTeam);
//                   }
//                 }}
//                 required
//               >
//                 <option value="" disabled>Select Team 2</option>
//                 {teams.map((team, index) => (
//                   <option key={index} value={team}>{team}</option>
//                 ))}
//               </select>
//             </div>
//             <div className="form-group">
//               <label htmlFor="venue">Venue:</label>
//               <select
//                 id="venue"
//                 value={venue}
//                 onChange={(e) => setVenue(e.target.value)}
//                 required
//               >
//                 <option value="" disabled>Select Venue</option>
//                 {venues.map((venue, index) => (
//                   <option key={index} value={venue}>{venue}</option>
//                 ))}
//               </select>
//             </div>
//             <div className="form-group">
//               <label htmlFor="currentScore">Current Score:</label>
//               <input
//                 type="number"
//                 id="currentScore"
//                 value={currentScore}
//                 onChange={(e) => setCurrentScore(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="form-group">
//               <label htmlFor="target">Target:</label>
//               <input
//                 type="number"
//                 id="target"
//                 value={target}
//                 onChange={(e) => setTarget(e.target.value)}
//                 required
//               />
//             </div>
//             <div className="form-group">
//               <label htmlFor="wicketsLeft">Wickets Left:</label>
//               <input
//                 type="number"
//                 id="wicketsLeft"
//                 value={wicketsLeft}
//                 onChange={(e) => setWicketsLeft(e.target.value)}
//                 required
//               />
//             </div>
//           </>
//         )}

//         {/* Conditional form fields for Model 2 (Score Prediction) */}
//         {modelChoice === 2 && (
//           <>  
//             <div className="form-group">
//               <label htmlFor="team1">Team 1:</label>
//               <select
//                 id="team1"
//                 value={team1}
//                 onChange={(e) => {
//                   const selectedTeam = e.target.value;
//                   if (selectedTeam === team2) {
//                     alert("Team 1 and Team 2 cannot be the same.");
//                   } else {
//                     setTeam1(selectedTeam);
//                   }
//                 }}
//                 required
//               >
//                 <option value="" disabled>Select Team 1</option>
//                 {teams.map((team, index) => (
//                   <option key={index} value={team}>{team}</option>
//                 ))}
//               </select>
//             </div>
//             <div className="form-group">
//               <label htmlFor="team2">Team 2:</label>
//               <select
//                 id="team2"
//                 value={team2}
//                 onChange={(e) => {
//                   const selectedTeam = e.target.value;
//                   if (selectedTeam === team1) {
//                     alert("Team 1 and Team 2 cannot be the same.");
//                   } else {
//                     setTeam2(selectedTeam);
//                   }
//                 }}
//                 required
//               >
//                 <option value="" disabled>Select Team 2</option>
//                 {teams.map((team, index) => (
//                   <option key={index} value={team}>{team}</option>
//                 ))}
//               </select>
//             </div>

//             <div className="form-group">
//               <label htmlFor="venue">Venue:</label>
//               <select
//                 id="venue"
//                 value={venue}
//                 onChange={(e) => setVenue(e.target.value)}
//                 required
//               >
//                 <option value="" disabled>Select Venue</option>
//                 {venues.map((venue, index) => (
//                   <option key={index} value={venue}>{venue}</option>
//                 ))}
//               </select>
//             </div>
//             <div className="form-group">
//               <label htmlFor="tossWinner">Toss Winner:</label>
//               <select
//                 id="tossWinner"
//                 value={tossWinner}
//                 onChange={(e) => setTossWinner(e.target.value)}
//                 required
//               >
//                 <option value="" disabled>Select Toss Winner</option>
//                 <option value={team1} disabled={!team1}>{team1}</option>
//                 <option value={team2} disabled={!team2}>{team2}</option>
//               </select>
//             </div>
//             <div className="form-group">
//               <label htmlFor="opt">Opt to:</label>
//               <select id="opt" value={opt} onChange={(e) => setOpt(e.target.value)}>
//                 <option value="bat">Bat</option>
//                 <option value="bowl">Bowl</option>
//               </select>
//             </div>
//           </>
//         )}

//         <button type="submit" className="submit-button">Get Prediction</button>
//       </form>
//       {prediction === '' && (
//   <div className="winner-display">
//     {prediction}
//   </div>
// )}

//     </div>
//   );
// };

//export default MatchForm;

// import React, { useState } from 'react';
// import axios from 'axios'; // Import axios for HTTP requests
// import './MatchForm.css'; // Import the CSS file

// const MatchForm = () => {
//   const [battingTeam, setBattingTeam] = useState('');
//   const [bowlingTeam, setBowlingTeam] = useState('');
//   const [venue, setVenue] = useState('');
//   const [currentScore, setCurrentScore] = useState('');
//   const [target, setTarget] = useState('');
//   const [overs, setOvers] = useState('');
//   const [currentWickets, setCurrentWickets] = useState('');
//   const [winner, setWinner] = useState(''); // State to hold the prediction result

//   // Sample data for teams and venues
//   const teams = [
//     'Gujarat Titans', 'Rajasthan Royals', 'Lucknow Super Giants',
//     'Punjab Kings', 'Mumbai Indians', 'Royal Challengers Bangalore',
//     'Kolkata Knight Riders', 'Sunrisers Hyderabad', 'Delhi Capitals',
//     'Chennai Super Kings'
//   ];

//   const venues = [
//     'Narendra Modi Stadium, Ahmedabad', 'Eden Gardens, Kolkata',
//     'Wankhede Stadium, Mumbai', 'Brabourne Stadium, Mumbai',
//     'Dr DY Patil Sports Academy, Mumbai',
//     'Maharashtra Cricket Association Stadium, Pune',
//     'Dubai International Cricket Stadium', 'Sharjah Cricket Stadium',
//     'Zayed Cricket Stadium, Abu Dhabi', 'Arun Jaitley Stadium, Delhi',
//     'MA Chidambaram Stadium, Chepauk, Chennai', 'Sheikh Zayed Stadium',
//     'Rajiv Gandhi International Stadium',
//     'Dr. Y.S. Rajasekhara Reddy ACA-VDCA Cricket Stadium',
//     'MA Chidambaram Stadium',
//     'Punjab Cricket Association IS Bindra Stadium', 'Wankhede Stadium',
//     'M.Chinnaswamy Stadium', 'Arun Jaitley Stadium', 'Eden Gardens',
//     'Sawai Mansingh Stadium',
//     'Maharashtra Cricket Association Stadium',
//     'Holkar Cricket Stadium', 'M Chinnaswamy Stadium',
//     'Feroz Shah Kotla', 'Green Park',
//     'Punjab Cricket Association IS Bindra Stadium, Mohali',
//     'Rajiv Gandhi International Stadium, Uppal',
//     'Saurashtra Cricket Association Stadium',
//     'Shaheed Veer Narayan Singh International Stadium',
//     'JSCA International Stadium Complex', 'Brabourne Stadium',
//     'Punjab Cricket Association Stadium, Mohali',
//     'MA Chidambaram Stadium, Chepauk', 'Sardar Patel Stadium, Motera',
//     'Barabati Stadium', 'Himachal Pradesh Cricket Association Stadium',
//     'Subrata Roy Sahara Stadium', 'Dr DY Patil Sports Academy',
//     'Vidarbha Cricket Association Stadium, Jamtha',
//     'New Wanderers Stadium', 'SuperSport Park', 'Kingsmead',
//     'OUTsurance Oval', "St George's Park", 'De Beers Diamond Oval',
//     'Buffalo Park', 'Newlands'
//   ];

//   const handleSubmit = async (e) => {
//     e.preventDefault();
  
//     // Validate target, current score, overs, and current wickets
//     if (target < 0 || target > 756) {
//       alert("Target must be between 0 and 756.");
//       setTarget(''); // Clear only the target field
//       return;
//     }
//     const parsedTarget = parseFloat(target);
//     const parsedCurrentScore = parseFloat(currentScore);
//     if (parsedTarget < 0 || parsedCurrentScore > parsedTarget) {
//       alert("Current Score must be between 0 and the target score.");
//       console.log(target,currentScore)
//       setCurrentScore(''); // Clear only the currentScore field
//       return;
//     }
//     if (overs < 0 || overs > 20) {
//       alert("Overs must be between 0 and 20.");
//       setOvers(''); // Clear only the overs field
//       return;
//     }
//     if (currentWickets < 0 || currentWickets > 10) {
//       alert("Current Wickets must be between 0 and 10.");
//       setCurrentWickets(''); // Clear only the currentWickets field
//       return;
//     }
  
//     // Send match details to FastAPI server for prediction
//     const matchDetails = {
//       BattingTeam: battingTeam,
//       BowlingTeam: bowlingTeam,
//       Venue: venue,
//       current_Score: parseFloat(currentScore),
//       target: parseFloat(target),
//       overs: parseFloat(overs),
//       current_wickets: parseFloat(currentWickets),
//     };
  
//     try {
//       // Send data to FastAPI for prediction
//       const response = await axios.post('http://localhost:8000/predict/', matchDetails);
  
//       // Extract prediction from response (assuming response is an array like [1, 0] or [0, 1])
//       const predictionResult = response.data.prediction; // assuming prediction is [1, 0] or [0, 1]
//       console.log(predictionResult)
  
//       // Mapping the prediction to teams based on the returned value
//       const x = predictionResult === 1 ? battingTeam : bowlingTeam;
//       console.log(x)
  
//       // Set the winner to be displayed
//       setWinner(`Predicted Winner: ${x}`);
  
//     } catch (error) {
//       console.error("Error predicting:", error);
//       setWinner("Error: Could not get prediction");
//     }
//   };
  
//   return (
//     <div className="match-form-container">
//       <h2 className="form-title">Match Prediction</h2>
//       <form onSubmit={handleSubmit} className="match-form">
//         <div className="form-group">
//           <label htmlFor="battingTeam">Batting Team:</label>
//           <select
//             id="battingTeam"
//             value={battingTeam}
//             onChange={(e) => {
//               const selectedTeam = e.target.value;
//               if (selectedTeam === bowlingTeam) {
//                 alert("Batting and Bowling teams cannot be the same.");
//               } else {
//                 setBattingTeam(selectedTeam);
//               }
//             }}
//             required
//           >
//             <option value="" disabled>Select Batting Team</option>
//             {teams.map((team, index) => (
//               <option key={index} value={team}>{team}</option>
//             ))}
//           </select>
//         </div>
  
//         <div className="form-group">
//           <label htmlFor="bowlingTeam">Bowling Team:</label>
//           <select
//             id="bowlingTeam"
//             value={bowlingTeam}
//             onChange={(e) => {
//               const selectedTeam = e.target.value;
//               if (selectedTeam === battingTeam) {
//                 alert("Batting and Bowling teams cannot be the same.");
//               } else {
//                 setBowlingTeam(selectedTeam);
//               }
//             }}
//             required
//           >
//             <option value="" disabled>Select Bowling Team</option>
//             {teams.map((team, index) => (
//               <option key={index} value={team}>{team}</option>
//             ))}
//           </select>
//         </div>
  
//         <div className="form-group">
//           <label htmlFor="venue">Venue:</label>
//           <select
//             id="venue"
//             value={venue}
//             onChange={(e) => setVenue(e.target.value)}
//             required
//           >
//             <option value="" disabled>Select Venue</option>
//             {venues.map((venue, index) => (
//               <option key={index} value={venue}>{venue}</option>
//             ))}
//           </select>
//         </div>
  
        
  
//         <div className="form-group">
//           <label htmlFor="target">Target:</label>
//           <input
//             type="number"
//             id="target"
//             value={target}
//             onChange={(e) => setTarget(e.target.value)}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="currentScore">Current Score:</label>
//           <input
//             type="number"
//             id="currentScore"
//             value={currentScore}
//             onChange={(e) => setCurrentScore(e.target.value)}
//             required
//           />
//         </div>
  
//         <div className="form-group">
//           <label htmlFor="overs">Overs Played:</label>
//           <input
//             type="number"
//             id="overs"
//             value={overs}
//             onChange={(e) => setOvers(e.target.value)}
//             required
//           />
//         </div>
  
//         <div className="form-group">
//           <label htmlFor="currentWickets">Current Wickets:</label>
//           <input
//             type="number"
//             id="currentWickets"
//             value={currentWickets}
//             onChange={(e) => setCurrentWickets(e.target.value)}
//             required
//           />
//         </div>
  
//         <button type="submit" className="submit-button">Get Prediction</button>
//       </form>
//       {winner && (
//         <div className="winner-display">
//           {winner}
//         </div>
//     )}
//     </div>
//   );}
//export default MatchForm;
// import React, { useState } from 'react';
// import axios from 'axios'; // Import axios for HTTP requests
// import './MatchForm.css'; // Import the CSS file

// const MatchForm = () => {
//   const [battingTeam, setBattingTeam] = useState('');
//   const [bowlingTeam, setBowlingTeam] = useState('');
//   const [venue, setVenue] = useState('');
//   const [currentScore, setCurrentScore] = useState('');
//   const [target, setTarget] = useState('');
//   const [overs, setOvers] = useState('');
//   const [currentWickets, setCurrentWickets] = useState('');
//   const [winner, setWinner] = useState(''); // State to hold the prediction result

//   const token = localStorage.getItem('authToken'); // Retrieve the token from localStorage

//   // Sample data for teams and venues
//   const teams = [
//     'Gujarat Titans', 'Rajasthan Royals', 'Lucknow Super Giants',
//     'Punjab Kings', 'Mumbai Indians', 'Royal Challengers Bangalore',
//     'Kolkata Knight Riders', 'Sunrisers Hyderabad', 'Delhi Capitals',
//     'Chennai Super Kings'
//   ];

//   const venues = [
//     'Narendra Modi Stadium, Ahmedabad', 'Eden Gardens, Kolkata',
//     'Wankhede Stadium, Mumbai', 'Brabourne Stadium, Mumbai',
//     'Dr DY Patil Sports Academy, Mumbai',
//     'Maharashtra Cricket Association Stadium, Pune',
//     'Dubai International Cricket Stadium', 'Sharjah Cricket Stadium',
//     'Zayed Cricket Stadium, Abu Dhabi', 'Arun Jaitley Stadium, Delhi',
//     'MA Chidambaram Stadium, Chepauk, Chennai', 'Sheikh Zayed Stadium',
//     'Rajiv Gandhi International Stadium',
//     'Dr. Y.S. Rajasekhara Reddy ACA-VDCA Cricket Stadium',
//     'MA Chidambaram Stadium',
//     'Punjab Cricket Association IS Bindra Stadium', 'Wankhede Stadium',
//     'M.Chinnaswamy Stadium', 'Arun Jaitley Stadium', 'Eden Gardens',
//     'Sawai Mansingh Stadium',
//     'Maharashtra Cricket Association Stadium',
//     'Holkar Cricket Stadium', 'M Chinnaswamy Stadium',
//     'Feroz Shah Kotla', 'Green Park',
//     'Punjab Cricket Association IS Bindra Stadium, Mohali',
//     'Rajiv Gandhi International Stadium, Uppal',
//     'Saurashtra Cricket Association Stadium',
//     'Shaheed Veer Narayan Singh International Stadium',
//     'JSCA International Stadium Complex', 'Brabourne Stadium',
//     'Punjab Cricket Association Stadium, Mohali',
//     'MA Chidambaram Stadium, Chepauk', 'Sardar Patel Stadium, Motera',
//     'Barabati Stadium', 'Himachal Pradesh Cricket Association Stadium',
//     'Subrata Roy Sahara Stadium', 'Dr DY Patil Sports Academy',
//     'Vidarbha Cricket Association Stadium, Jamtha',
//     'New Wanderers Stadium', 'SuperSport Park', 'Kingsmead',
//     'OUTsurance Oval', "St George's Park", 'De Beers Diamond Oval',
//     'Buffalo Park', 'Newlands'
//   ];

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     // Check for token before sending the request
//     if (!token) {
//       alert('You must be logged in to make a prediction.');
//       return;
//     }

//     // Validate target, current score, overs, and current wickets
    // if (target < 0 || target > 756) {
    //   alert("Target must be between 0 and 756.");
    //   setTarget(''); // Clear only the target field
    //   return;
    // }
    // const parsedTarget = parseFloat(target);
    // const parsedCurrentScore = parseFloat(currentScore);
    // if (parsedTarget < 0 || parsedCurrentScore > parsedTarget) {
    //   alert("Current Score must be between 0 and the target score.");
    //   setCurrentScore(''); // Clear only the currentScore field
    //   return;
    // }
    // if (overs < 0 || overs > 20) {
    //   alert("Overs must be between 0 and 20.");
    //   setOvers(''); // Clear only the overs field
    //   return;
    // }
    // if (currentWickets < 0 || currentWickets > 10) {
    //   alert("Current Wickets must be between 0 and 10.");
    //   setCurrentWickets(''); // Clear only the currentWickets field
    //   return;
    // }

//     // Send match details to FastAPI server for prediction
//     const matchDetails = {
//       BattingTeam: battingTeam,
//       BowlingTeam: bowlingTeam,
//       Venue: venue,
//       current_Score: parseFloat(currentScore),
//       target: parseFloat(target),
//       overs: parseFloat(overs),
//       current_wickets: parseFloat(currentWickets),
//     };

//     try {
//       // Send data to FastAPI for prediction
//       const response = await axios.post(
//         'http://localhost:3000/api/predict',
//         matchDetails,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`, // Attach the token in the headers
//           },
//         }
//       );

//       // Extract prediction from response
//       const predictionResult = response.data.prediction;

//       // Map prediction to winner
//       const predictedWinner = predictionResult === 1 ? battingTeam : bowlingTeam;
      // if (response.data.token) {
      //   localStorage.setItem('authToken', response.data.token);
      //   console.log('Token updated successfully',response.data.token);
      // }
//       // Set the winner to be displayed
//       setWinner(`Predicted Winner: ${predictedWinner}`);
//     } catch (error) {
//       if (error.response.status === 429){
//         setWinner("U have reached ur prediction limit for today.")
//       }
//       else{
//         console.error('Error predicting:', error);
//         setWinner('Error: Could not get prediction');
//       }
      
//     }
//   };

//   return (
//     <div className="match-form-container">
//       <h2 className="form-title">Match Prediction</h2>
//       <form onSubmit={handleSubmit} className="match-form">
//         <div className="form-group">
//           <label htmlFor="battingTeam">Batting Team:</label>
//           <select
//             id="battingTeam"
//             value={battingTeam}
//             onChange={(e) => {
//               const selectedTeam = e.target.value;
//               if (selectedTeam === bowlingTeam) {
//                 alert("Batting and Bowling teams cannot be the same.");
//               } else {
//                 setBattingTeam(selectedTeam);
//               }
//             }}
//             required
//           >
//             <option value="" disabled>Select Batting Team</option>
//             {teams.map((team, index) => (
//               <option key={index} value={team}>{team}</option>
//             ))}
//           </select>
//         </div>

//         <div className="form-group">
//           <label htmlFor="bowlingTeam">Bowling Team:</label>
//           <select
//             id="bowlingTeam"
//             value={bowlingTeam}
//             onChange={(e) => {
//               const selectedTeam = e.target.value;
//               if (selectedTeam === battingTeam) {
//                 alert("Batting and Bowling teams cannot be the same.");
//               } else {
//                 setBowlingTeam(selectedTeam);
//               }
//             }}
//             required
//           >
//             <option value="" disabled>Select Bowling Team</option>
//             {teams.map((team, index) => (
//               <option key={index} value={team}>{team}</option>
//             ))}
//           </select>
//         </div>

//         <div className="form-group">
//           <label htmlFor="venue">Venue:</label>
//           <select
//             id="venue"
//             value={venue}
//             onChange={(e) => setVenue(e.target.value)}
//             required
//           >
//             <option value="" disabled>Select Venue</option>
//             {venues.map((venue, index) => (
//               <option key={index} value={venue}>{venue}</option>
//             ))}
//           </select>
//         </div>

//         <div className="form-group">
//           <label htmlFor="target">Target:</label>
//           <input
//             type="number"
//             id="target"
//             value={target}
//             onChange={(e) => setTarget(e.target.value)}
//             required
//           />
//         </div>
//         <div className="form-group">
//           <label htmlFor="currentScore">Current Score:</label>
//           <input
//             type="number"
//             id="currentScore"
//             value={currentScore}
//             onChange={(e) => setCurrentScore(e.target.value)}
//             required
//           />
//         </div>

//         <div className="form-group">
//           <label htmlFor="overs">Overs Played:</label>
//           <input
//             type="number"
//             id="overs"
//             value={overs}
//             onChange={(e) => setOvers(e.target.value)}
//             required
//           />
//         </div>

//         <div className="form-group">
//           <label htmlFor="currentWickets">Current Wickets:</label>
//           <input
//             type="number"
//             id="currentWickets"
//             value={currentWickets}
//             onChange={(e) => setCurrentWickets(e.target.value)}
//             required
//           />
//         </div>

//         <button type="submit" className="submit-button">Get Prediction</button>
//       </form>
//       {winner && (
//         <div className="winner-display">
//           {winner}
//         </div>
//       )}
//     </div>
//   );
// };

// export default MatchForm;
import React, { useState } from 'react';
import axios from 'axios'; // Import axios for HTTP requests
import './MatchForm.css'; // Import the CSS file

const MatchForm = () => {
  const [model, setModel] = useState(''); // State to store selected model
  const [battingTeam, setBattingTeam] = useState('');
  const [bowlingTeam, setBowlingTeam] = useState('');
  const [venue, setVenue] = useState('');
  const [currentScore, setCurrentScore] = useState(0);
  const [target, setTarget] = useState(0);
  const [overs, setOvers] = useState(0);
  const [currentWickets, setCurrentWickets] = useState(0);
  const [winner, setWinner] = useState(''); // State to hold the prediction result
  const [tossWinner, setTossWinner] = useState('');
  const [tossDecision, setTossDecision] = useState('');

  const token = localStorage.getItem('authToken'); // Retrieve the token from localStorage

  // Sample data for teams and venues
  const teams = [
    'Gujarat Titans', 'Rajasthan Royals', 'Lucknow Super Giants',
    'Punjab Kings', 'Mumbai Indians', 'Royal Challengers Bangalore',
    'Kolkata Knight Riders', 'Sunrisers Hyderabad', 'Delhi Capitals',
    'Chennai Super Kings'
  ];

  const venues = [
    'Narendra Modi Stadium, Ahmedabad', 'Eden Gardens, Kolkata',
       'Wankhede Stadium, Mumbai', 'Brabourne Stadium, Mumbai',
       'Dr DY Patil Sports Academy, Mumbai',
       'Maharashtra Cricket Association Stadium, Pune',
       'Dubai International Cricket Stadium', 'Sharjah Cricket Stadium',
       'Zayed Cricket Stadium, Abu Dhabi', 'Arun Jaitley Stadium, Delhi',
       'MA Chidambaram Stadium, Chepauk, Chennai', 'Sheikh Zayed Stadium',
       
       'Dr. Y.S. Rajasekhara Reddy ACA-VDCA Cricket Stadium',
       'MA Chidambaram Stadium',
       'Punjab Cricket Association IS Bindra Stadium', 'Wankhede Stadium',
       'M.Chinnaswamy Stadium', 'Arun Jaitley Stadium', 'Eden Gardens',
       'Sawai Mansingh Stadium',
       'Maharashtra Cricket Association Stadium',
       'Holkar Cricket Stadium', 'M Chinnaswamy Stadium',
       'Feroz Shah Kotla', 'Green Park',
       'Punjab Cricket Association IS Bindra Stadium, Mohali',
       'Rajiv Gandhi International Stadium, Uppal',
       'Saurashtra Cricket Association Stadium',
       'Shaheed Veer Narayan Singh International Stadium',
       'JSCA International Stadium Complex', 'Brabourne Stadium',
       'Punjab Cricket Association Stadium, Mohali',
       'MA Chidambaram Stadium, Chepauk', 'Sardar Patel Stadium, Motera',
       'Barabati Stadium', 'Himachal Pradesh Cricket Association Stadium',
       'Subrata Roy Sahara Stadium', 'Dr DY Patil Sports Academy',
       'Vidarbha Cricket Association Stadium, Jamtha',
       'New Wanderers Stadium', 'SuperSport Park', 'Kingsmead',
       'OUTsurance Oval', "St George's Park", 'De Beers Diamond Oval',
       'Buffalo Park', 'Newlands'
  ];
  const cities=[
    'Bengaluru', 'Dharamsala', 'Mohali', 'Chandigarh',
    'Indore', 'Delhi', 'Mumbai', 'Navi Mumbai',
    'Kolkata', 'Jaipur', 'Guwahati', 'Hyderabad',
    'Chennai', 'Lucknow', 'Ahmedabad'

  ]
  


  const handleSubmit = async (e) => {
    e.preventDefault();
    if (target < 0 || target > 756) {
      alert("Target must be between 0 and 756.");
      setTarget(''); // Clear only the target field
      return;
    }
    const parsedTarget = parseFloat(target);
    const parsedCurrentScore = parseFloat(currentScore);
    if (parsedTarget < 0 || parsedCurrentScore > parsedTarget) {
      alert("Current Score must be between 0 and the target score.");
      setCurrentScore(''); // Clear only the currentScore field
      return;
    }
    if (overs < 0 || overs > 20) {
      alert("Overs must be between 0 and 20.");
      setOvers(''); // Clear only the overs field
      return;
    }
    if (currentWickets < 0 || currentWickets > 10) {
      alert("Current Wickets must be between 0 and 10.");
      setCurrentWickets(''); // Clear only the currentWickets field
      return;
    }

    // Check for token before sending the request
    if (!token) {
      alert('You must be logged in to make a prediction.');
      return;
    }


    const matchDetails = {
      model, // Include the selected model
      BattingTeam: battingTeam,
      BowlingTeam: bowlingTeam,
      Venue: venue,
      current_Score: parseFloat(currentScore),
      target: parseFloat(target),
      overs: parseFloat(overs),
      
      current_wickets: parseFloat(currentWickets),
      TossWinner: tossWinner,
      TossDecision: tossDecision,
    };

    try {
      const response = await axios.post(
        'http://localhost:3000/api/predict',
        matchDetails,
        {
          headers: {
            Authorization: `Bearer ${token}`, // Attach the token in the headers
          },
        }
      );
      if (model==='Model1'){
        const predictionResult = response.data.prediction;
        const predictedWinner = predictionResult === 1 ? battingTeam : bowlingTeam;
        setWinner(`Predicted Winner: ${predictedWinner}`);}
      else if (model==='Model3'){
        const predictionResult = response.data.prediction;
        console.log(response.data)
        setWinner(`Predicted Score: ${predictionResult}`);
      }
      else{
        const predictionResult = response.data.prediction;
        
        setWinner(`Predicted Winner: ${predictionResult}`);}
        
      
      
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token);
        console.log('Token updated successfully',response.data.token);
      }
    } catch (error) {
      console.error('Error predicting:', error);
      setWinner('Error: Could not get prediction');
    }
  };

  return (
    <div className="match-form-container">
      <h2 className="form-title">Match Prediction</h2>
      <form onSubmit={handleSubmit} className="match-form">
        <div className="form-group">
          <label htmlFor="model">Select Prediction Model:</label>
          <select
            id="model"
            value={model}
            onChange={(e) => setModel(e.target.value)}
            required
          >
            <option value="" disabled>Select Model</option>
            
            <option value="Model2">Winner Before Match</option>
            <option value="Model3">First Innings Score Prediction</option>
            <option value="Model1">Winner After FirstInnings</option>
           
          </select>
        </div>

        {model==='Model1'&& (
          <>
            <div className="form-group">
              <label htmlFor="battingTeam">Batting Team:</label>
              <select
                id="battingTeam"
                value={battingTeam}
                onChange={(e) => {
                  const selectedTeam = e.target.value;
                  if (selectedTeam === bowlingTeam) {
                    alert("Batting and Bowling teams cannot be the same.");
                  } else {
                    setBattingTeam(selectedTeam);
                  }
                }}
                required
              >
                <option value="" disabled>Select Batting Team</option>
                {teams.map((team, index) => (
                  <option key={index} value={team}>{team}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="bowlingTeam">Bowling Team:</label>
              <select
                id="bowlingTeam"
                value={bowlingTeam}
                onChange={(e) => {
                  const selectedTeam = e.target.value;
                  if (selectedTeam === battingTeam) {
                    alert("Batting and Bowling teams cannot be the same.");
                  } else {
                    setBowlingTeam(selectedTeam);
                  }
                }}
                required
              >
                <option value="" disabled>Select Bowling Team</option>
                {teams.map((team, index) => (
                  <option key={index} value={team}>{team}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="venue">Venue:</label>
              <select
                id="venue"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                required
              >
                <option value="" disabled>Select Venue</option>
                {venues.map((venue, index) => (
                  <option key={index} value={venue}>{venue}</option>
                ))}
              </select>
            </div>

            
            <div className="form-group">
             <label htmlFor="target">Target:</label>
               <input
                  type="number"
                  id="target"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="currentScore">Current Score:</label>
                <input
                  type="number"
                  id="currentScore"
                  value={currentScore}
                  onChange={(e) => setCurrentScore(e.target.value)}
                  required
                />
              </div>
                    
              <div className="form-group">
                <label htmlFor="overs">Overs Played:</label>
                <input
                  type="number"
                  id="overs"
                  value={overs}
                  onChange={(e) => setOvers(e.target.value)}
                  required
                />
              </div>
                    
              <div className="form-group">
                <label htmlFor="currentWickets">Current Wickets:</label>
                <input
                  type="number"
                  id="currentWickets"
                  value={currentWickets}
                  onChange={(e) => setCurrentWickets(e.target.value)}
                  required
          />
        </div>
          </>
        )}
         {model === 'Model2' && (
          <>
            <div className="form-group">
              <label htmlFor="battingTeam">Team A:</label>
              <select
                id="battingTeam"
                value={battingTeam}
                onChange={(e) => {
                  const selectedTeam = e.target.value;
                  if (selectedTeam === bowlingTeam) {
                    alert("Team A and Team B cannot be the same.");
                  } else {
                    setBattingTeam(selectedTeam);
                  }
                }}
                required
              >
                <option value="" disabled>Select Team A</option>
                {teams.map((team, index) => (
                  <option key={index} value={team}>{team}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="bowlingTeam">Team B:</label>
              <select
                id="bowlingTeam"
                value={bowlingTeam}
                onChange={(e) => {
                  const selectedTeam = e.target.value;
                  if (selectedTeam === battingTeam) {
                    alert("Team A and Team B cannot be the same.");
                  } else {
                    setBowlingTeam(selectedTeam);
                  }
                }}
                required
              >
                <option value="" disabled>Select Team B</option>
                {teams.map((team, index) => (
                  <option key={index} value={team}>{team}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="venue">Venue:</label>
              <select
                id="venue"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                required
              >
                <option value="" disabled>Select Venue</option>
                {cities.map((city, index) => (
                  <option key={index} value={city}>{city}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="tossWinner">Toss Winner:</label>
              <select
                id="tossWinner"
                value={tossWinner}
                onChange={(e) => setTossWinner(e.target.value)}
                required
              >
                <option value="" disabled>Select Toss Winner</option>
                {battingTeam && <option value={battingTeam}>{battingTeam}</option>}
                {bowlingTeam && <option value={bowlingTeam}>{bowlingTeam}</option>}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="tossDecision">Toss Decision:</label>
              <select
                id="tossDecision"
                value={tossDecision}
                onChange={(e) => setTossDecision(e.target.value)}
                required
              >
                <option value="" disabled>Select Toss Decision</option>
                <option value="Bat">Bat</option>
                <option value="Bowl">Bowl</option>
              </select>
            </div>
          </>
        )}
        {model==='Model3'&& (
          <>
            <div className="form-group">
              <label htmlFor="battingTeam">Batting Team:</label>
              <select
                id="battingTeam"
                value={battingTeam}
                onChange={(e) => {
                  const selectedTeam = e.target.value;
                  if (selectedTeam === bowlingTeam) {
                    alert("Batting and Bowling teams cannot be the same.");
                  } else {
                    setBattingTeam(selectedTeam);
                  }
                }}
                required
              >
                <option value="" disabled>Select Batting Team</option>
                {teams.map((team, index) => (
                  <option key={index} value={team}>{team}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="bowlingTeam">Bowling Team:</label>
              <select
                id="bowlingTeam"
                value={bowlingTeam}
                onChange={(e) => {
                  const selectedTeam = e.target.value;
                  if (selectedTeam === battingTeam) {
                    alert("Batting and Bowling teams cannot be the same.");
                  } else {
                    setBowlingTeam(selectedTeam);
                  }
                }}
                required
              >
                <option value="" disabled>Select Bowling Team</option>
                {teams.map((team, index) => (
                  <option key={index} value={team}>{team}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="tossWinner">Toss Winner:</label>
              <select
                id="tossWinner"
                value={tossWinner}
                onChange={(e) => setTossWinner(e.target.value)}
                required
              >
                <option value="" disabled>Select Toss Winner</option>
                {battingTeam && <option value={battingTeam}>{battingTeam}</option>}
                {bowlingTeam && <option value={bowlingTeam}>{bowlingTeam}</option>}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="tossDecision">Toss Decision:</label>
              <select
                id="tossDecision"
                value={tossDecision}
                onChange={(e) => setTossDecision(e.target.value)}
                required
              >
                <option value="" disabled>Select Toss Decision</option>
                <option value="Bat">Bat</option>
                <option value="Bowl">Bowl</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="venue">Venue:</label>
              <select
                id="venue"
                value={venue}
                onChange={(e) => setVenue(e.target.value)}
                required
              >
                <option value="" disabled>Select Venue</option>
                {cities.map((city, index) => (
                  <option key={index} value={city}>{city}</option>
                ))}
              </select>
            </div>

            
            
              <div className="form-group">
                <label htmlFor="target">Current Score:</label>
                <input
                  type="number"
                  id="target"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  required
                />
              </div>
                    
              <div className="form-group">
                <label htmlFor="overs">Overs Played:</label>
                <input
                  type="number"
                  id="overs"
                  value={overs}
                  onChange={(e) => setOvers(e.target.value)}
                  required
                />
              </div>
                    
              <div className="form-group">
                <label htmlFor="currentWickets">Current Wickets:</label>
                <input
                  type="number"
                  id="currentWickets"
                  value={currentWickets}
                  onChange={(e) => setCurrentWickets(e.target.value)}
                  required
          />
        </div>
          </>
        )}

        <button type="submit" className="submit-button">Get Prediction</button>
      </form>
      {winner && (
        <div className="winner-display">
          {winner}
        </div>
      )}
    </div>
  );
};

export default MatchForm;
