import os
import numpy as np
import tensorflow as tf
from PIL import Image
from io import BytesIO
import random

MODEL_PATH = 'model.h5'

# Common plant diseases class labels for demonstration
CLASS_LABELS = [
    'Apple___Apple_scab',
    'Apple___Black_rot',
    'Apple___healthy',
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    'Corn_(maize)___Common_rust_',
    'Corn_(maize)___healthy',
    'Grape___Black_rot',
    'Grape___Esca_(Black_Measles)',
    'Grape___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
    'Tomato___Bacterial_spot',
    'Tomato___Early_blight',
    'Tomato___Late_blight',
    'Tomato___healthy'
]

# Try to load the model if it exists
try:
    if os.path.exists(MODEL_PATH):
        print(f"Loading model from {MODEL_PATH}...")
        model = tf.keras.models.load_model(MODEL_PATH)
    else:
        print(f"Model file {MODEL_PATH} not found. Running in mock mode.")
        model = None
except Exception as e:
    print(f"Error loading model: {e}. Running in mock mode.")
    model = None

def preprocess_image(image_bytes):
    """
    Preprocess the uploaded image for the CNN model.
    """
    try:
        image = Image.open(BytesIO(image_bytes)).convert('RGB')
        # Resize to match the input shape of the model (e.g., 224x224 for MobileNetV2)
        image = image.resize((224, 224))
        img_array = np.array(image)
        # Normalize pixel values
        img_array = img_array / 255.0
        # Expand dimensions to create a batch of 1
        img_array = np.expand_dims(img_array, axis=0)
        return img_array
    except Exception as e:
        print(f"Error preprocessing image: {e}")
        return None

def predict_disease(image_bytes):
    """
    Predict the disease from the image bytes.
    Returns: (disease_name, confidence_score)
    """
    img_array = preprocess_image(image_bytes)
    
    if img_array is None:
        return ('Error processing image', 0.0)

    # If we have a real model, use it
    if model is not None:
        try:
            predictions = model.predict(img_array)
            predicted_class_idx = np.argmax(predictions[0])
            confidence = float(predictions[0][predicted_class_idx])
            
            disease_name = CLASS_LABELS[predicted_class_idx] if predicted_class_idx < len(CLASS_LABELS) else 'Unknown'
            return (disease_name.replace('___', ' - ').replace('_', ' '), confidence)
        except Exception as e:
            print(f"Prediction error: {e}")
            return ('Prediction failed', 0.0)
    
    # MOCK MODE: Return a random class label and confidence to demonstrate the UI
    # In a real scenario, this block wouldn't exist or would throw an error.
    mock_idx = random.randint(0, len(CLASS_LABELS) - 1)
    mock_disease = CLASS_LABELS[mock_idx].replace('___', ' - ').replace('_', ' ')
    mock_confidence = random.uniform(0.70, 0.99)
    
    return (mock_disease, mock_confidence)
