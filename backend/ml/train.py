import pandas as pd
import numpy as np
import joblib
import json
import os
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.svm import SVC
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix
from scipy.sparse import hstack

from feature_engineering import extract_features_vector, get_feature_names

def train_and_evaluate():
    current_dir = os.path.dirname(os.path.abspath(__file__))
    dataset_path = os.path.join(current_dir, 'dataset.csv')
    
    df = pd.read_csv(dataset_path)
    
    # Advanced TF-IDF with bi-grams
    tfidf = TfidfVectorizer(max_features=200, stop_words='english', ngram_range=(1, 2))
    X_text = tfidf.fit_transform(df['text'])
    
    # Manual heuristic features
    X_manual = np.array([extract_features_vector(text) for text in df['text']])
    
    # Combine both feature sets
    X = hstack([X_text, X_manual]).tocsr()
    y = df['label'].values
    
    # Save the fitted TF-IDF vectorizer for inference
    joblib.dump(tfidf, os.path.join(current_dir, 'tfidf.pkl'))
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
    
    models = {
        'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),
        'Gradient Boosting': GradientBoostingClassifier(n_estimators=100, random_state=42),
        'Logistic Regression': LogisticRegression(max_iter=1000, random_state=42),
        'SVM': SVC(probability=True, random_state=42)
    }
    
    best_model = None
    best_f1 = -1
    best_metrics = {}
    best_name = ""
    
    for name, model in models.items():
        print(f"Training {name}...")
        model.fit(X_train, y_train)
        y_pred = model.predict(X_test)
        
        f1 = f1_score(y_test, y_pred, zero_division=0)
        
        if f1 > best_f1:
            best_f1 = f1
            best_model = model
            best_name = name
            
            if hasattr(model, "predict_proba"):
                y_prob = model.predict_proba(X_test)[:, 1]
                roc_auc = roc_auc_score(y_test, y_prob) if len(np.unique(y_test)) > 1 else 0
            else:
                roc_auc = 0
                
            cm = confusion_matrix(y_test, y_pred).tolist()
                
            best_metrics = {
                'model': name,
                'accuracy': accuracy_score(y_test, y_pred) * 100,
                'precision': precision_score(y_test, y_pred, zero_division=0) * 100,
                'recall': recall_score(y_test, y_pred, zero_division=0) * 100,
                'f1': f1 * 100,
                'roc_auc': roc_auc,
                'confusion_matrix': cm
            }
            
    print(f"Best model selected: {best_name} with F1-Score: {best_f1:.4f}")
            
    # Save the best model
    model_path = os.path.join(current_dir, 'model.pkl')
    joblib.dump(best_model, model_path)
    
    # Extract feature names
    tfidf_names = tfidf.get_feature_names_out().tolist()
    manual_names = get_feature_names()
    all_feature_names = tfidf_names + manual_names
    
    # Handle feature importances based on model type
    if hasattr(best_model, 'feature_importances_'):
        importance = best_model.feature_importances_.tolist()
    elif hasattr(best_model, 'coef_'):
        # For Logistic Regression, use absolute coefficients
        importance = np.abs(best_model.coef_[0]).tolist()
    else:
        importance = [0.0] * len(all_feature_names)
        
    best_metrics['feature_importance'] = importance
    best_metrics['feature_names'] = all_feature_names
    
    metrics_path = os.path.join(current_dir, 'metrics.json')
    with open(metrics_path, 'w') as f:
        json.dump(best_metrics, f)
        
    print(f"Training complete. Best model: {best_name}")
    print(f"Metrics saved to {metrics_path}")

if __name__ == "__main__":
    train_and_evaluate()
