from .feature_engineering import extract_features

def explain_prediction(text: str, is_phishing: bool, confidence: float, model_used: str) -> dict:
    features = extract_features(text)
    
    indicators = []
    
    if features['suspicious_domains'] > 0:
        indicators.append({
            "name": "Suspicious Domains",
            "description": "Found lookalike or known bad domains in URLs.",
            "severity": "high"
        })
        
    if features['ip_based_urls'] > 0:
        indicators.append({
            "name": "IP-Based URL",
            "description": "Links pointing directly to IP addresses are highly suspicious.",
            "severity": "high"
        })
        
    if features['urgent_keywords'] > 0:
        indicators.append({
            "name": "Urgency/Threats",
            "description": f"Found {features['urgent_keywords']} urgency triggers (e.g., immediate, restricted, suspended).",
            "severity": "high" if features['urgent_keywords'] > 1 else "medium"
        })
        
    if features['credential_keywords'] > 0:
        indicators.append({
            "name": "Credential Harvesting",
            "description": "Found keywords requesting passwords, logins, or verification.",
            "severity": "high"
        })
        
    if features['financial_keywords'] > 0:
        indicators.append({
            "name": "Financial Request",
            "description": "Mentions high-risk financial or payment terms.",
            "severity": "high"
        })
        
    if features['suspicious_attachments'] > 0:
        indicators.append({
            "name": "Suspicious Attachment Hook",
            "description": "References to unexpected attachments or invoices.",
            "severity": "medium"
        })
        
    if features.get('bec_fraud_indicators', 0) > 0:
        indicators.append({
            "name": "CEO Fraud / BEC Patterns",
            "description": "Found patterns commonly used in Business Email Compromise and gift card fraud.",
            "severity": "high"
        })
        
    if features.get('obfuscation_chars', 0) > 0:
        indicators.append({
            "name": "Text Obfuscation",
            "description": f"Detected {features['obfuscation_chars']} hidden or zero-width characters used to bypass spam filters.",
            "severity": "high"
        })
        
    if features.get('text_entropy', 0) > 4.5:
        indicators.append({
            "name": "High Text Entropy",
            "description": "The email text has unusually high character entropy, suggesting randomly generated obfuscated content.",
            "severity": "medium"
        })
        
    if features.get('cta_density', 0) > 0.1:
        indicators.append({
            "name": "Aggressive Call-to-Action",
            "description": "Extremely high density of action verbs pushing you to click or log in.",
            "severity": "medium"
        })
        
    if features['num_urls'] > 3:
        indicators.append({
            "name": "Numerous Links",
            "description": f"Contains {features['num_urls']} links, which is unusually high.",
            "severity": "medium"
        })
        
    if is_phishing and len(indicators) == 0:
        indicators.append({
            "name": "Statistical Anomaly",
            "description": "The machine learning model detected anomalous structural patterns typical of phishing.",
            "severity": "medium"
        })
        
    if not is_phishing and len(indicators) == 0:
        indicators.append({
            "name": "Safe Profile",
            "description": "No malicious indicators or anomalies were found by the model.",
            "severity": "safe"
        })
        
    return {
        "indicators": indicators,
        "features_extracted": features,
        "model_used": model_used
    }
