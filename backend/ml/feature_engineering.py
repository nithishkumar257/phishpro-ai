import re
import math
import numpy as np
from collections import Counter

def calculate_entropy(text: str) -> float:
    if not text:
        return 0.0
    entropy = 0.0
    length = len(text)
    counts = Counter(text)
    for count in counts.values():
        p = count / length
        entropy -= p * math.log2(p)
    return entropy

def extract_features(text: str) -> dict:
    features = {}
    text_lower = text.lower()
    
    # 1. URL extraction
    url_pattern = re.compile(r'(?i)\b((?:https?://|www\d{0,3}[.]|[a-z0-9.\-]+[.][a-z]{2,4}/)(?:[^\s()<>]+|\(([^\s()<>]+|(\([^\s()<>]+\)))*\))+(?:\(([^\s()<>]+|(\([^\s()<>]+\)))*\)|[^\s`!()\[\]{};:\'".,<>?«»“”‘’]))')
    urls = url_pattern.findall(text)
    urls = [u[0] for u in urls]
    features['num_urls'] = len(urls)
    
    # 2. Suspicious domains & IP-based URLs
    lookalike_domains = ["paypa1", "go0gle", "micros0ft", "secu1re", "login-", "update-", "-secure", "password-", "-reset", "account-", "fake-bank", "verify-", "support-"]
    features['suspicious_domains'] = sum(1 for url in urls if any(d in url.lower() for d in lookalike_domains))
    
    ip_url_pattern = re.compile(r'https?://\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}')
    features['ip_based_urls'] = sum(1 for url in urls if ip_url_pattern.search(url))
    
    # 3. Urgent / Action Keywords
    urgent_keywords = ["urgent", "immediate", "action required", "suspended", "suspension", "restricted", "verify", "warning", "alert", "closure", "deactivation", "failure to", "important notice", "security alert"]
    features['urgent_keywords'] = sum(1 for w in urgent_keywords if w in text_lower)
    
    # 4. Credential & Auth Keywords
    credential_keywords = ["password", "login details", "password reset", "reset your password", "unauthorized access", "account locked", "sign in", "confirm identity"]
    features['credential_keywords'] = sum(1 for w in credential_keywords if w in text_lower)
    
    # 5. Financial & Crypto Keywords
    financial_keywords = ["wire transfer", "bank account", "invoice", "payment required", "bitcoin", "crypto", "cash bonus", "wallet", "usdt", "eth", "funds", "deposit"]
    features['financial_keywords'] = sum(1 for w in financial_keywords if w in text_lower)
    
    # 6. BEC / CEO Fraud Indicators
    bec_keywords = ["are you at your desk", "confidential request", "wire transfer immediately", "available right now", "gift cards", "do me a favor", "highly confidential"]
    features['bec_fraud_indicators'] = sum(1 for w in bec_keywords if w in text_lower)
    
    # 7. Call-to-Action (CTA) Verbs
    cta_verbs = ["click", "login", "verify", "download", "open", "update", "confirm", "claim", "renew", "review"]
    words = re.findall(r'\b\w+\b', text_lower)
    features['cta_density'] = sum(1 for w in words if w in cta_verbs) / len(words) if words else 0.0
    
    # 8. Structural stats
    features['email_length'] = len(text)
    features['excessive_punctuation'] = len(re.findall(r'[!?:;$\-]', text))
    features['capitalization_ratio'] = sum(1 for c in text if c.isupper()) / len(text) if len(text) > 0 else 0.0
    
    # 9. Attachments
    attachment_keywords = ["attached invoice", "see attachment", "find attached", ".pdf", ".exe", ".zip", ".doc", ".xls"]
    features['suspicious_attachments'] = sum(1 for w in attachment_keywords if w in text_lower)
    
    # 10. Advanced Obfuscation & Entropy
    features['text_entropy'] = calculate_entropy(text)
    features['obfuscation_chars'] = len(re.findall(r'[\u200B\u200C\u200D\uFEFF]', text)) # Zero-width characters
    
    return features

def get_feature_names() -> list:
    return [
        'num_urls',
        'suspicious_domains',
        'ip_based_urls',
        'urgent_keywords',
        'credential_keywords',
        'financial_keywords',
        'bec_fraud_indicators',
        'cta_density',
        'email_length',
        'excessive_punctuation',
        'capitalization_ratio',
        'suspicious_attachments',
        'text_entropy',
        'obfuscation_chars'
    ]

def extract_features_vector(text: str) -> list:
    f = extract_features(text)
    names = get_feature_names()
    return [f[name] for name in names]
