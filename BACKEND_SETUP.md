# Plant Leaf Disease Detection - Backend Setup Guide

## Overview
This guide explains how to set up the FastAPI Python backend for the Plant Leaf Disease Detection application using the **PlantVillage Dataset** with 38 disease classes covering 14 plant species.

**Important:** Lovable creates the React frontend. You need to deploy the Python backend separately.

## Dataset Information

This application uses the **PlantVillage Dataset**, which includes:
- **38 disease classes** (12 healthy + 26 diseased)
- **14 plant species**: Apple, Blueberry, Cherry, Corn, Grape, Orange, Peach, Bell Pepper, Potato, Raspberry, Soybean, Squash, Strawberry, and Tomato
- **54,000+ images** for training and testing
- Available at: https://www.kaggle.com/datasets/abdallahalidev/plantvillage-dataset

## Backend Architecture

### Tech Stack
- **FastAPI** - Modern Python web framework
- **TensorFlow/Keras** - ML model inference
- **EfficientNetB4** - Pre-trained model for disease detection
- **OpenCV** - Image processing
- **Pillow** - Image manipulation
- **ReportLab** - PDF generation
- **Uvicorn** - ASGI server

### File Structure
```
backend/
├── main.py                 # FastAPI application entry point
├── models/
│   └── model.keras        # Your trained EfficientNetB4 model
├── utils/
│   ├── preprocessing.py   # Image preprocessing functions
│   ├── gradcam.py        # Grad-CAM heatmap generation
│   ├── severity.py       # Severity calculation logic
│   └── pdf_generator.py  # PDF report creation
├── data/
│   └── disease_info.json # Disease causes and cures database
├── media/
│   ├── uploads/          # Temporary uploaded images
│   ├── overlays/         # Generated Grad-CAM overlays
│   └── reports/          # Generated PDF reports
├── requirements.txt      # Python dependencies
├── Dockerfile           # Docker container setup
└── docker-compose.yml   # Docker Compose configuration
```

## Setup Instructions

### 1. Install Python Dependencies

Create `requirements.txt`:
```txt
fastapi==0.109.0
uvicorn[standard]==0.27.0
tensorflow==2.15.0
opencv-python==4.9.0.80
pillow==10.2.0
python-multipart==0.0.6
reportlab==4.0.9
numpy==1.26.3
```

Install:
```bash
cd backend
pip install -r requirements.txt
```

### 2. Create FastAPI Application

**File: `backend/main.py`**
```python
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, FileResponse
import tensorflow as tf
import numpy as np
from PIL import Image
import io
import uuid
import os
from utils.preprocessing import preprocess_image
from utils.gradcam import generate_gradcam
from utils.severity import calculate_severity
from utils.pdf_generator import generate_pdf_report
import json

app = FastAPI(title="Plant Disease Detection API")

# CORS Configuration - Update with your frontend URL
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080", "https://your-frontend-domain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model
MODEL_PATH = "models/model.keras"
model = tf.keras.models.load_model(MODEL_PATH)

# Load disease information
with open("data/disease_info.json", "r") as f:
    DISEASE_INFO = json.load(f)

# PlantVillage Dataset - 38 Disease Classes
CLASSES = [
    "Apple___Apple_scab",
    "Apple___Black_rot",
    "Apple___Cedar_apple_rust",
    "Apple___healthy",
    "Blueberry___healthy",
    "Cherry_(including_sour)___Powdery_mildew",
    "Cherry_(including_sour)___healthy",
    "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot",
    "Corn_(maize)___Common_rust_",
    "Corn_(maize)___Northern_Leaf_Blight",
    "Corn_(maize)___healthy",
    "Grape___Black_rot",
    "Grape___Esca_(Black_Measles)",
    "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)",
    "Grape___healthy",
    "Orange___Haunglongbing_(Citrus_greening)",
    "Peach___Bacterial_spot",
    "Peach___healthy",
    "Pepper,_bell___Bacterial_spot",
    "Pepper,_bell___healthy",
    "Potato___Early_blight",
    "Potato___Late_blight",
    "Potato___healthy",
    "Raspberry___healthy",
    "Soybean___healthy",
    "Squash___Powdery_mildew",
    "Strawberry___Leaf_scorch",
    "Strawberry___healthy",
    "Tomato___Bacterial_spot",
    "Tomato___Early_blight",
    "Tomato___Late_blight",
    "Tomato___Leaf_Mold",
    "Tomato___Septoria_leaf_spot",
    "Tomato___Spider_mites Two-spotted_spider_mite",
    "Tomato___Target_Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato___Tomato_mosaic_virus",
    "Tomato___healthy"
]

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/predict")
async def predict_disease(file: UploadFile = File(...)):
    try:
        # Read and validate image
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        
        # Preprocess image
        preprocessed = preprocess_image(image)
        
        # Make prediction
        predictions = model.predict(preprocessed)
        top_indices = np.argsort(predictions[0])[-3:][::-1]
        
        top_predictions = [
            {
                "disease": CLASSES[idx],
                "confidence": float(predictions[0][idx])
            }
            for idx in top_indices
        ]
        
        # Generate Grad-CAM
        top_class = CLASSES[top_indices[0]]
        gradcam_overlay = generate_gradcam(model, preprocessed, top_class)
        
        # Save overlay
        overlay_filename = f"{uuid.uuid4()}.png"
        overlay_path = f"media/overlays/{overlay_filename}"
        gradcam_overlay.save(overlay_path)
        
        # Calculate severity
        severity = calculate_severity(predictions[0][top_indices[0]], gradcam_overlay)
        
        # Get disease info
        disease_key = top_class.replace("___", "_").lower()
        info = DISEASE_INFO.get(disease_key, {
            "cause": "Information not available",
            "cure": "Consult agricultural expert"
        })
        
        # Generate PDF report
        pdf_filename = f"{uuid.uuid4()}.pdf"
        pdf_path = f"media/reports/{pdf_filename}"
        generate_pdf_report(
            image,
            top_predictions,
            severity,
            info["cause"],
            info["cure"],
            overlay_path,
            pdf_path
        )
        
        return JSONResponse({
            "predictions": top_predictions,
            "severity_percent": severity,
            "cause": info["cause"],
            "cure": info["cure"],
            "gradcam_url": f"/media/overlays/{overlay_filename}",
            "pdf_url": f"/media/reports/{pdf_filename}"
        })
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/media/{folder}/{filename}")
async def get_media(folder: str, filename: str):
    file_path = f"media/{folder}/{filename}"
    if not os.path.exists(file_path):
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(file_path)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
```

### 3. Create Preprocessing Utility

**File: `backend/utils/preprocessing.py`**
```python
import numpy as np
from tensorflow.keras.applications.efficientnet import preprocess_input
from PIL import Image

def preprocess_image(image: Image.Image, target_size=(380, 380)):
    """Preprocess image for EfficientNetB4."""
    image = image.resize(target_size)
    image_array = np.array(image)
    image_array = np.expand_dims(image_array, axis=0)
    return preprocess_input(image_array)
```

### 4. Create Grad-CAM Generator

**File: `backend/utils/gradcam.py`**
```python
import tensorflow as tf
import numpy as np
from PIL import Image
import cv2

def generate_gradcam(model, preprocessed_image, target_class, layer_name="top_conv"):
    """Generate Grad-CAM heatmap overlay."""
    # Get the last convolutional layer
    last_conv_layer = model.get_layer(layer_name)
    
    # Create gradient model
    grad_model = tf.keras.models.Model(
        inputs=model.input,
        outputs=[last_conv_layer.output, model.output]
    )
    
    with tf.GradientTape() as tape:
        conv_outputs, predictions = grad_model(preprocessed_image)
        class_idx = np.argmax(predictions[0])
        loss = predictions[:, class_idx]
    
    # Compute gradients
    grads = tape.gradient(loss, conv_outputs)
    pooled_grads = tf.reduce_mean(grads, axis=(0, 1, 2))
    
    conv_outputs = conv_outputs[0]
    heatmap = conv_outputs @ pooled_grads[..., tf.newaxis]
    heatmap = tf.squeeze(heatmap)
    heatmap = tf.maximum(heatmap, 0) / tf.math.reduce_max(heatmap)
    heatmap = heatmap.numpy()
    
    # Resize heatmap to image size
    heatmap = cv2.resize(heatmap, (380, 380))
    heatmap = np.uint8(255 * heatmap)
    heatmap = cv2.applyColorMap(heatmap, cv2.COLORMAP_JET)
    
    # Overlay on original
    original = (preprocessed_image[0] + 1) * 127.5  # Denormalize
    original = np.uint8(original)
    overlay = cv2.addWeighted(original, 0.6, heatmap, 0.4, 0)
    
    return Image.fromarray(cv2.cvtColor(overlay, cv2.COLOR_BGR2RGB))
```

### 5. Create Severity Calculator

**File: `backend/utils/severity.py`**
```python
import numpy as np
from PIL import Image

def calculate_severity(confidence: float, gradcam_overlay: Image.Image) -> int:
    """Calculate disease severity from confidence and lesion area."""
    # Convert overlay to numpy array
    overlay_array = np.array(gradcam_overlay)
    
    # Calculate red channel intensity (lesion area proxy)
    red_channel = overlay_array[:, :, 0]
    lesion_area = np.sum(red_channel > 150) / red_channel.size
    
    # Combine confidence and lesion area
    severity = (confidence * 0.6 + lesion_area * 0.4) * 100
    
    return int(min(severity, 100))
```

### 6. Create PDF Generator

**File: `backend/utils/pdf_generator.py`**
```python
from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from PIL import Image

def generate_pdf_report(
    original_image: Image.Image,
    predictions: list,
    severity: int,
    cause: str,
    cure: str,
    overlay_path: str,
    output_path: str
):
    """Generate PDF report with analysis results."""
    c = canvas.Canvas(output_path, pagesize=letter)
    width, height = letter
    
    # Title
    c.setFont("Helvetica-Bold", 24)
    c.drawString(50, height - 50, "Plant Disease Analysis Report")
    
    # Images
    c.setFont("Helvetica", 12)
    c.drawString(50, height - 100, "Original Image:")
    c.drawImage(ImageReader(original_image), 50, height - 350, width=200, height=200)
    
    c.drawString(300, height - 100, "Grad-CAM Overlay:")
    c.drawImage(ImageReader(overlay_path), 300, height - 350, width=200, height=200)
    
    # Predictions
    y_position = height - 400
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, y_position, "Top Predictions:")
    y_position -= 20
    
    c.setFont("Helvetica", 12)
    for i, pred in enumerate(predictions, 1):
        c.drawString(70, y_position, f"{i}. {pred['disease']}: {pred['confidence']*100:.1f}%")
        y_position -= 20
    
    # Severity
    y_position -= 20
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, y_position, f"Severity: {severity}%")
    
    # Cause & Cure
    y_position -= 40
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, y_position, "Cause:")
    y_position -= 20
    c.setFont("Helvetica", 10)
    c.drawString(50, y_position, cause[:100])
    
    y_position -= 40
    c.setFont("Helvetica-Bold", 14)
    c.drawString(50, y_position, "Recommended Treatment:")
    y_position -= 20
    c.setFont("Helvetica", 10)
    c.drawString(50, y_position, cure[:100])
    
    c.save()
```

## Deployment Options

### Option 1: Railway
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway init
railway up
```

### Option 2: Render
1. Create `render.yaml`:
```yaml
services:
  - type: web
    name: plant-disease-api
    env: python
    buildCommand: pip install -r requirements.txt
    startCommand: uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Option 3: Docker
**File: `Dockerfile`**
```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

**File: `docker-compose.yml`**
```yaml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "8000:8000"
    volumes:
      - ./media:/app/media
    environment:
      - MODEL_PATH=/app/models/model.keras
```

Run:
```bash
docker-compose up -d
```

## Connect Frontend to Backend

Update the frontend environment variable:

Create `.env` in your Lovable project:
```env
VITE_API_URL=https://your-backend-url.com
```

The frontend is already configured to use this in `src/lib/api.ts`.

## Testing

Test the backend:
```bash
curl -X POST http://localhost:8000/predict \
  -F "file=@test_leaf.jpg"
```

## Next Steps

1. Train your EfficientNetB4 model with your dataset
2. Create `disease_info.json` with all 39 classes
3. Deploy backend to Railway/Render/Docker
4. Update frontend `.env` with backend URL
5. Test end-to-end flow

## Need Help?

- FastAPI Docs: https://fastapi.tiangolo.com
- TensorFlow Guide: https://www.tensorflow.org/guide
- Grad-CAM Tutorial: https://keras.io/examples/vision/grad_cam/
