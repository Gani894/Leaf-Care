# LeafCare AI — Plant Disease Detection & Diagnostics

AI-powered web application for detecting plant leaf diseases across **38 PlantVillage classes** covering **14 crop species**. Upload or capture a leaf photo to get instant diagnosis, confidence scores, severity analysis, treatment recommendations, and downloadable PDF reports.

## Features

- **Image Upload & Camera Capture:** Drag-and-drop upload or mobile camera capture (`JPG`, `PNG`, `WEBP` up to 10MB).
- **AI Disease Classification:** Classifies leaf images into 38 PlantVillage classes via the `predict-disease` Supabase Edge Function powered by Gemini Vision (`google/gemini-2.5-flash`), with non-leaf image validation.
- **Confidence & Severity Analysis:** Displays prediction confidence alongside an interactive SVG circular severity gauge (`0–100%`: Low, Moderate, High).
- **Cause & Treatment Guidance:** Looks up detailed disease causes and recommended treatments from a local 38-class knowledge base.
- **PDF Diagnostic Reports:** Generates and downloads structured reports directly in the browser using `jsPDF`.
- **Disease Encyclopedia (`/diseases`):** Browse all 38 supported healthy and diseased plant classes grouped by crop species.

## Supported Crops (14 Species / 38 Classes)

Apple, Blueberry, Cherry, Corn (Maize), Grape, Orange, Peach, Bell Pepper, Potato, Raspberry, Soybean, Squash, Strawberry, and Tomato.

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui (Radix UI), React Router, Lucide Icons, jsPDF
- **Backend / AI:** Supabase Edge Functions (Deno) + Gemini Vision (`google/gemini-2.5-flash`)
- **Optional Python Backend Guide:** See [BACKEND_SETUP.md](./BACKEND_SETUP.md) for FastAPI + EfficientNetB4 setup instructions.

## Project Structure

```text
├── public/
├── src/
│   ├── components/
│   │   ├── ui/                  # shadcn/ui primitives
│   │   ├── ImageUpload.tsx      # Drag & drop + camera upload
│   │   ├── ResultsDisplay.tsx   # Diagnosis view & PDF export
│   │   └── SeverityGauge.tsx    # Circular SVG severity gauge
│   ├── data/
│   │   └── diseaseDatabase.ts   # 38-class PlantVillage cause & cure info
│   ├── integrations/supabase/   # Supabase client & types
│   ├── pages/
│   │   ├── Index.tsx            # Home & image analysis workflow
│   │   ├── Diseases.tsx         # Supported diseases directory
│   │   └── NotFound.tsx         # 404 page
│   └── App.tsx                  # Router & providers
├── supabase/
│   └── functions/predict-disease/
│       └── index.ts             # Edge function for leaf image analysis
├── .env.example                 # Environment variable template
└── package.json
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and fill in your Supabase project credentials:
   ```env
   VITE_SUPABASE_PROJECT_ID="your-supabase-project-id"
   VITE_SUPABASE_PUBLISHABLE_KEY="your-supabase-publishable-key"
   VITE_SUPABASE_URL="https://your-project-id.supabase.co"
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:8080/`.

4. **Build & lint:**
   ```bash
   npm run lint
   npm run build
   ```
