from flask import Flask, request, jsonify, render_template
import os
from model import predict_disease

app = Flask(__name__)
# Allow files up to 10MB
app.config['MAX_CONTENT_LENGTH'] = 10 * 1024 * 1024

# Ensure upload directory exists if we want to save them temporarily, but here we process in memory
os.makedirs('static/uploads', exist_ok=True)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({'error': 'No image part in the request'}), 400
        
    file = request.files['image']
    if file.filename == '':
        return jsonify({'error': 'No image selected for uploading'}), 400
        
    try:
        # Read the file bytes directly
        img_bytes = file.read()
        
        # Get prediction
        disease_name, confidence = predict_disease(img_bytes)
        
        # Determine status (healthy vs diseased) based on class name
        # A simple check: if 'healthy' is in the name
        status = 'healthy' if 'healthy' in disease_name.lower() else 'diseased'
        
        return jsonify({
            'success': True,
            'disease': disease_name,
            'confidence': f"{confidence * 100:.2f}%",
            'status': status
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
