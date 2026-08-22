# AI Plant Disease Prediction

This project is a Flask-based web application that predicts plant diseases from uploaded leaf images using a deep learning model. It is designed for quick disease detection and can be used as a lightweight demo or a starting point for a real plant-health monitoring system.

## Features

- Upload a plant leaf image from the browser
- Predict whether the plant is healthy or diseased
- Display predicted disease name and confidence score
- Built with Flask and TensorFlow/Keras
- Includes training script for custom datasets
- Provides a simple user interface for demo use

## Tech Stack

- Python
- Flask
- TensorFlow
- Keras
- NumPy
- Pillow
- HTML/CSS/JavaScript

## Project Structure

```text
AI--Plant-Disease-Prediction/
├── app.py                  # Flask application and prediction API
├── model.py                # Model loader and prediction logic
├── train.py                # Model training pipeline
├── requirements.txt        # Python dependencies
├── README.md               # Project documentation
├── static/
│   ├── script.js           # Front-end interaction logic
│   └── style.css           # Styling for the app
├── templates/
│   └── index.html          # Upload UI
└── model.h5                # Trained model file (if present)
```

## Installation

1. Clone the repository:

```bash
git clone https://github.com/Bhagavathimurugesan816/AI--Plant-Disease-Prediction.git
cd AI--Plant-Disease-Prediction
```

2. Create a virtual environment (optional but recommended):

```bash
python -m venv venv
venv\Scripts\activate
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

## Run the Application

Start the Flask app:

```bash
python app.py
```

Then open your browser and go to:

```text
http://localhost:5000
```

## Training the Model

The project includes a training script in `train.py`.

To train a model:

1. Prepare a dataset with folders such as:

```text
dataset/
├── train/
│   ├── class_1/
│   ├── class_2/
│   └── ...
└── val/
    ├── class_1/
    ├── class_2/
    └── ...
```

2. Run the trainer:

```bash
python train.py
```

3. The trained model will be saved as `model.h5`.

> Note: If `model.h5` is not present, the app falls back to mock predictions for demo purposes.

## Model Notes

This project uses `MobileNetV2` as the base model for transfer learning. The training script is designed for plant disease classification tasks and can be adapted to larger image datasets.

## Future Improvements

- Add more plant species and disease classes
- Improve prediction accuracy with larger datasets
- Add disease treatment suggestions
- Save uploaded images for monitoring or retraining
- Deploy to a cloud platform such as Render, Heroku, or Azure

## License

This project is intended for educational and demo purposes.

## Author

Bhagavathi Murugesan
