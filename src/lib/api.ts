// API Configuration for FastAPI Backend
// Replace with your actual FastAPI backend URL
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export interface PredictionResponse {
  predictions: Array<{
    disease: string;
    confidence: number;
  }>;
  severity_percent: number;
  cause: string;
  cure: string;
  gradcam_url?: string;
  pdf_url?: string;
}

export const predictDisease = async (imageFile: File): Promise<PredictionResponse> => {
  const formData = new FormData();
  formData.append("file", imageFile);

  try {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Prediction API error:", error);
    throw error;
  }
};

export const checkHealth = async (): Promise<{ status: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    return await response.json();
  } catch (error) {
    console.error("Health check error:", error);
    throw error;
  }
};
