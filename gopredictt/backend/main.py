from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from pathlib import Path

# Initialize FastAPI app
app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust origins as per your requirement
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
import pickle




# Load models
model1_path = Path(__file__).parent / "MLmodels" / "SecondInningWinner22.joblib"
Model1 = joblib.load(model1_path)

model2_path = Path(__file__).parent / "MLmodels" / "random_forest_model.joblib"
Model2 = joblib.load(model2_path)

# Model3 (score prediction) may require TensorFlow/Keras; attempt to load but don't crash if missing.
model3_path = Path(__file__).parent / "MLmodels" / "score_prediction.joblib"
Model3 = None
try:
    import os
    os.environ['TF_CPP_MIN_LOG_LEVEL'] = '3'
    os.environ['TF_ENABLE_ONEDNN_OPTS'] = '0'
    Model3 = joblib.load(model3_path)
except Exception as e:
    print(f"Warning: Could not load Model3 (score_prediction): {e}")


# Load match data for Model2
matches = pd.read_csv('matches.csv')

# Mappings
team_mapping = {
    'Gujarat Titans': 2, 'Rajasthan Royals': 7, 'Lucknow Super Giants': 4,
    'Punjab Kings': 6, 'Mumbai Indians': 5, 'Royal Challengers Bangalore': 8,
    'Kolkata Knight Riders': 3, 'Sunrisers Hyderabad': 9,
    'Delhi Capitals': 1, 'Chennai Super Kings': 0,
}

teams = {
    2: 'Gujarat Titans', 7: 'Rajasthan Royals', 4: 'Lucknow Super Giants',
    6: 'Punjab Kings', 5: 'Mumbai Indians', 8: 'Royal Challengers Bangalore',
    3: 'Kolkata Knight Riders', 9: 'Sunrisers Hyderabad',
    1: 'Delhi Capitals', 0: 'Chennai Super Kings',
}

venue_mapping = {
    'Bengaluru': 8, 'Dharamsala': 6, 'Mohali': 6, 'Chandigarh': 6,
    'Indore': 6, 'Delhi': 1, 'Mumbai': 5, 'Navi Mumbai': 5,
    'Kolkata': 3, 'Jaipur': 7, 'Guwahati': 7, 'Hyderabad': 9,
    'Chennai': 0, 'Lucknow': 4, 'Ahmedabad': 2
}

# Input schema
class InputData(BaseModel):
    model: str
    BattingTeam: str
    BowlingTeam: str
    Venue: str
    current_Score: float = 0
    target: float = 0
    overs: float = 0
    current_wickets: float = 0
    TossWinner: str
    TossDecision: str

@app.post("/predict/")
def predict(data: InputData):
    if data.model == 'Model1':
        # Calculate features for Model1
        runs_left = data.target - data.current_Score
        balls_left = 126 - ((6 * int(data.overs)) + (data.overs - int(data.overs)) * 10)
        rrr = round(runs_left * 6 / balls_left, 2) if balls_left > 0 else 0
        balls_faced = 126 - balls_left
        crr = round(data.current_Score * 6 / balls_faced, 2) if balls_faced > 0 else 0
        wickets_left = 10 - data.current_wickets

        input_data = pd.DataFrame({
            'BattingTeam': [data.BattingTeam],
            'BowlingTeam': [data.BowlingTeam],
            'Venue': [data.Venue],
            'current_Score': [data.current_Score],
            'runs_left': [runs_left],
            'balls_left': [balls_left],
            'current_wickets': [data.current_wickets],
            'wickets_left': [wickets_left],
            'crr': [crr],
            'rrr': [rrr]
        })

        prediction = Model1.predict(input_data)
        return {"prediction": int(prediction[0])}

    elif data.model == 'Model2':
        # Map teams and venue
        batting_team = team_mapping.get(data.BattingTeam)
        bowling_team = team_mapping.get(data.BowlingTeam)
        venue = venue_mapping.get(data.Venue)
        toss_winner = team_mapping.get(data.TossWinner)
        toss_decision = 1 if data.TossDecision.lower() == 'bat' else 0

        # Validate inputs
        if None in (batting_team, bowling_team, venue, toss_winner):
            raise HTTPException(
                status_code=400,
                detail="Invalid input values. Please check the team or venue names."
            )

        if venue not in [batting_team, bowling_team]:
            venue = batting_team

        try:
            first_innings_score = matches[matches["city"] == venue]["first_innings_score"].iloc[0]
            second_innings_score = matches[matches["city"] == venue]["second_innings_score"].iloc[0]
        except IndexError:
            raise HTTPException(
                status_code=400,
                detail=f"No data available for venue: {data.Venue}"
            )

        input_data = np.array([[venue, batting_team, bowling_team, toss_winner, toss_decision,
                                first_innings_score, second_innings_score]])
        
        prediction = Model2.predict(input_data)
        predicted_team = teams.get(prediction[0], "Unknown")
        return {"prediction": predicted_team}
    elif data.model== 'Model3':
        # Model3 may not be available if TensorFlow/Keras is not installed
        if Model3 is None:
            raise HTTPException(status_code=503, detail="Model3 (score prediction) is unavailable on this server.")
        team_numbers = {'Royal Challengers Bengaluru': 1, 'Punjab Kings': 2, 'Delhi Capitals': 3, 'Mumbai Indians': 4, 'Kolkata Knight Riders': 5, 'Rajasthan Royals': 6, 'Sunrisers Hyderabad': 7, 'Chennai Super Kings': 8, 'Lucknow Super Giants': 9, 'Gujarat Titans':1}
        batting_team = team_numbers.get(data.BattingTeam)
        bowling_team = team_numbers.get(data.BowlingTeam)
        home = {'Bangalore': 1, 'Bengaluru': 1, 'Dharamsala': 2, 'Mohali': 2, 'Chandigarh': 2, 'Indore': 2, 'Delhi': 3, 'Mumbai': 4, 'Navi Mumbai': 4, 'Kolkata': 5, 'Jaipur': 6, 'Guwahati': 6, 'Hyderabad': 7, 'Chennai': 8, 'Lucknow': 9,'Ahmedabad':0}
        venue = home.get(data.Venue)
        toss_winner = team_numbers.get(data.TossWinner)
        toss_decision = 1 if data.TossDecision.lower() == 'bat' else 2
        final_df=pd.read_csv('final_df.csv')
        y = final_df[["first_innings_score"]]
        scaler_y = StandardScaler()
        y_scaled = scaler_y.fit_transform(y.values)

        humid = final_df[final_df["city"] == venue]["due_factor"].iloc[0]
        bs = final_df[final_df["city"] == venue]["boundary_size"].iloc[0]

        over = data.overs
        cum = int(data.current_Score)
        cumw = int(data.current_wickets)

        input_data = np.array([[batting_team, bowling_team, toss_winner, toss_decision, venue, humid, bs, over, cum, cumw]])
        input_data = input_data.reshape(1, 10)

        y_pred_scaled = Model3.predict(input_data)

        predicted_score = scaler_y.inverse_transform(y_pred_scaled)
        return {"prediction": int(predicted_score[0][0])}


    else:
        raise HTTPException(status_code=400, detail="Invalid model selected. Choose 'Model1' or 'Model2'.")


# Run FastAPI application:
# Use the following command to start the application:
# uvicorn filename:app --reload
