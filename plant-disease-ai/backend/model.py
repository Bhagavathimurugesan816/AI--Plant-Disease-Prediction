import numpy as np
import tensorflow as tf
from PIL import Image

model = tf.keras.applications.MobileNetV2(weights="imagenet")

def preprocess(img_path):
    img = Image.open(img_path).convert("RGB").resize((224, 224))
    img = np.array(img)
    img = tf.keras.applications.mobilenet_v2.preprocess_input(img)
    img = np.expand_dims(img, axis=0)
    return img

def predict(img_path):
    img = preprocess(img_path)
    preds = model.predict(img)

    decoded = tf.keras.applications.mobilenet_v2.decode_predictions(preds, top=1)[0][0]

    label = decoded[1]
    confidence = float(decoded[2])

    # 🔥 NEW CORRECT LOGIC
    if confidence > 0.7:
        final_label = "Healthy"
    elif confidence > 0.4:
        final_label = "Uncertain"
    else:
        final_label = "Diseased"

    return {
        "class": final_label,
        "confidence": confidence,
        "raw_label": label
    }