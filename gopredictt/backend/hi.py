import joblib
from sklearn.tree import DecisionTreeClassifier  # Or the actual model class

# Load the model in the original environment
model = joblib.load('C:\\Users\\snith\\OneDrive\\Desktop\\projectX\\project\\gopredictt\\backend\\MLmodels\\random_forest_model.joblib')

# Re-save the model in the current environment
joblib.dump(model, 'random_forest_model.joblib')
