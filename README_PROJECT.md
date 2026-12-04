# 🌿 LeafCare AI - Plant Disease Detection System

A complete, production-ready web application for detecting plant diseases using AI-powered image analysis with the **PlantVillage Dataset**.

## 📊 Dataset

**PlantVillage Dataset** - 38 Disease Classes
- **Plant Species (14):** Apple, Blueberry, Cherry, Corn, Grape, Orange, Peach, Bell Pepper, Potato, Raspberry, Soybean, Squash, Strawberry, and Tomato
- **Disease Classes (38):** 12 healthy plant classes + 26 diseased classes
- **Training Images:** 54,000+ expertly curated images
- **Source:** https://www.kaggle.com/datasets/abdallahalidev/plantvillage-dataset

## 🎯 Features

### Frontend (React + TailwindCSS)
✅ **Image Upload**
- Drag & drop interface
- Camera capture on mobile devices
- Instant image preview
- 10MB size limit with validation

✅ **AI Analysis Display**
- Top 3 disease predictions with confidence scores
- Supports all 38 PlantVillage disease classes
- Animated progress bars
- Real-time loading states

✅ **Grad-CAM Visualization**
- Interactive lesion heatmap overlay
- Toggle between original and heatmap views
- Visual explanation of AI decisions

✅ **Disease Information**
- Comprehensive database of all 38 disease classes
- Detailed cause explanations
- Treatment recommendations
- Severity gauge (0-100%)
- Browse all supported diseases on /diseases page

✅ **PDF Report Generation**
- Downloadable comprehensive reports
- Includes images, predictions, and recommendations

✅ **Responsive Design**
- Mobile-first approach
- Plant/nature-inspired color palette
- Smooth animations and transitions

## 🏗️ Architecture

### Frontend (This Repository)
- **Framework:** React 18 + Vite
- **Styling:** TailwindCSS with custom design system
- **UI Components:** shadcn/ui
- **State Management:** React Hooks
- **API Client:** Native Fetch API

### Backend (Separate Deployment Required)
- **Framework:** FastAPI + Python
- **ML Model:** EfficientNetB4 (Keras/TensorFlow)
- **Image Processing:** OpenCV + Pillow
- **Visualization:** Grad-CAM heatmaps
- **Reports:** ReportLab PDF generation

See `BACKEND_SETUP.md` for complete backend setup instructions.

## 🚀 Quick Start

### Frontend Development

1. **Install dependencies:**
```bash
npm install
```

2. **Start development server:**
```bash
npm run dev
```

3. **Configure backend URL:**
Create `.env` file:
```env
VITE_API_URL=http://localhost:8000
```

### Connect to Backend

The frontend expects a FastAPI backend with these endpoints:

- `POST /predict` - Upload image, receive predictions
- `GET /health` - Health check
- `GET /media/{folder}/{filename}` - Serve generated files

Response format:
```json
{
  "predictions": [
    {"disease": "Tomato Late Blight", "confidence": 0.92},
    {"disease": "Tomato Early Blight", "confidence": 0.06},
    {"disease": "Tomato Healthy", "confidence": 0.02}
  ],
  "severity_percent": 78,
  "cause": "Detailed explanation...",
  "cure": "Treatment recommendations...",
  "gradcam_url": "/media/overlays/abc123.png",
  "pdf_url": "/media/reports/def456.pdf"
}
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui base components
│   ├── ImageUpload.tsx        # Drag & drop + camera upload
│   ├── ResultsDisplay.tsx     # Main results container
│   ├── SeverityGauge.tsx      # Circular severity indicator
│   └── GradCAMViewer.tsx      # Heatmap overlay viewer
├── lib/
│   ├── api.ts                 # Backend API client
│   └── utils.ts               # Utility functions
├── pages/
│   ├── Index.tsx              # Main application page
│   └── NotFound.tsx           # 404 page
├── index.css                  # Design system tokens
└── App.tsx                    # Root component

BACKEND_SETUP.md               # Complete backend guide
```

## 🎨 Design System

The app uses a nature-inspired color palette defined in `src/index.css`:

- **Primary:** Forest green (`hsl(145 55% 32%)`)
- **Secondary:** Soft green (`hsl(142 35% 85%)`)
- **Accent:** Earth brown (`hsl(35 65% 45%)`)
- **Background:** Cream (`hsl(42 47% 97%)`)
- **Success:** Fresh green (`hsl(142 70% 45%)`)
- **Warning:** Amber (`hsl(38 92% 50%)`)
- **Destructive:** Red (`hsl(0 72% 51%)`)

All colors use HSL for consistency and theme-ability.

## 🔧 Technologies

### Core
- React 18.3
- TypeScript
- Vite
- TailwindCSS 3

### UI & Components
- shadcn/ui (Radix UI primitives)
- Lucide React (icons)
- Sonner (toast notifications)

### Backend Integration
- REST API via Fetch
- FormData for file uploads
- Environment variables for config

## 📦 Deployment

### Frontend (Lovable)
Deploy directly through Lovable:
1. Click "Share" → "Publish"
2. Configure custom domain if needed

### Backend Options
See `BACKEND_SETUP.md` for detailed instructions:
- **Railway:** `railway up`
- **Render:** Push to GitHub + connect
- **Docker:** `docker-compose up`
- **Fly.io:** `fly deploy`

## 🔌 Backend Setup

**Important:** The Python/FastAPI backend must be deployed separately.

Follow the comprehensive guide in `BACKEND_SETUP.md` which includes:
- Complete FastAPI application code
- EfficientNetB4 model integration
- Grad-CAM heatmap generation
- Severity calculation algorithm
- PDF report generation
- Docker containerization
- Deployment instructions

## 🧪 Mock Mode

The app currently runs with mock data for testing the UI without a backend:
- Simulated 2.5s prediction delay
- Pre-defined sample predictions
- Mock Grad-CAM overlay (uses original image)

To connect to a real backend:
1. Deploy the FastAPI backend (see `BACKEND_SETUP.md`)
2. Update `.env` with backend URL
3. Replace mock logic in `src/pages/Index.tsx` with actual API call:

```typescript
// Replace the setTimeout mock with:
const result = await predictDisease(imageFile);
setResult(result);
setIsAnalyzing(false);
```

## 📊 ML Model Requirements

The backend expects an EfficientNetB4 model with:
- **Input:** RGB images, 380×380 pixels
- **Preprocessing:** EfficientNetB4 standard preprocessing
- **Output:** 39 plant disease classes
- **Format:** `.keras` or SavedModel

### Example Classes
```
Apple___Apple_scab
Apple___Black_rot
Apple___Cedar_apple_rust
Apple___healthy
Tomato___Late_blight
Tomato___Early_blight
Tomato___healthy
... (39 total)
```

## 🐛 Troubleshooting

### CORS Errors
Update FastAPI CORS configuration with your frontend URL:
```python
allow_origins=["https://your-frontend-domain.com"]
```

### Image Upload Fails
- Check file size (max 10MB)
- Verify image format (JPG, PNG, WEBP)
- Ensure backend accepts `multipart/form-data`

### Grad-CAM Not Showing
- Verify backend returns `gradcam_url`
- Check media file serving endpoint
- Ensure correct layer name in Grad-CAM generator

## 📄 License

MIT License - feel free to use for your projects!

## 🤝 Contributing

This is a Lovable-generated frontend. To contribute:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

For backend contributions, see `BACKEND_SETUP.md`.

## 📚 Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com)
- [TensorFlow Guide](https://www.tensorflow.org/guide)
- [Grad-CAM Tutorial](https://keras.io/examples/vision/grad_cam/)
- [EfficientNet Paper](https://arxiv.org/abs/1905.11946)
- [Lovable Documentation](https://docs.lovable.dev)

---

Built with ❤️ using Lovable + FastAPI + TensorFlow
