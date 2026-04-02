import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
import os

def predict_price(filename):
    # Path to the csv file
    filepath = os.path.join('uplaods', filename) # Note: 'uplaods' matches your folder typo
    df = pd.read_csv(filepath)
    
    # Simple preprocessing: using index as time factor
    df['Date_Ordinal'] = np.arange(len(df))
    X = df[['Date_Ordinal']]
    y = df['Close'] # Assumes your CSV has a 'Close' column
    
    model = LinearRegression()
    model.fit(X, y)
    
    # Predict the next day
    next_day = np.array([[len(df)]])
    prediction = model.predict(next_day)
    
    return round(prediction[0], 2)