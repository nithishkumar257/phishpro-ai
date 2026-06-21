import os
import joblib
from typing import List, Tuple
from ml.feature_engineering import extract_features, extract_features_vector
from ml.explainability import explain_prediction
from scipy.sparse import hstack
import numpy as np

# Load model globally to avoid loading on every request
current_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(current_dir, '..', 'ml', 'model.pkl')
tfidf_path = os.path.join(current_dir, '..', 'ml', 'tfidf.pkl')

model = None
tfidf = None
model_name = "Unknown Model"

try:
    if os.path.exists(model_path) and os.path.exists(tfidf_path):
        model = joblib.load(model_path)
        tfidf = joblib.load(tfidf_path)
        model_name = type(model).__name__
except Exception as e:
    print(f"Error loading model: {e}")

def analyze_email_content(raw_text: str) -> Tuple[bool, float, List[dict], dict]:
    # If model failed to load, fallback to safe
    if model is None or tfidf is None:
        return False, 0.0, [{"name": "Model Error", "description": "Machine Learning model not found or failed to load. Please train the model.", "severity": "medium"}], {"error": "Model not loaded", "model_used": "None"}
        
    features_vector = extract_features_vector(raw_text)
    
    # Predict
    X_text = tfidf.transform([raw_text])
    X_manual = np.array([features_vector])
    X = hstack([X_text, X_manual]).tocsr()
    
    prediction = model.predict(X)[0]
    
    is_phishing = bool(prediction == 1)
    
    # Get confidence
    if hasattr(model, "predict_proba"):
        probabilities = model.predict_proba(X)[0]
        # probability of the predicted class
        confidence = probabilities[1] if is_phishing else probabilities[0]
    else:
        # If model doesn't support proba, just use 1.0 or 0.8
        confidence = 0.85
        
    # Explainability mapping
    explanation = explain_prediction(raw_text, is_phishing, confidence, model_name)
    indicators = explanation['indicators']
    debug_features = explanation['features_extracted']

    # Include raw features vector in debug for UI
    debug_features['_raw_vector'] = features_vector
    debug_features['_model'] = model_name
    if hasattr(model, "predict_proba"):
        debug_features['_prob_safe'] = round(probabilities[0] * 100, 2)
        debug_features['_prob_phishing'] = round(probabilities[1] * 100, 2)

    return is_phishing, round(confidence * 100, 1), indicators, debug_features
