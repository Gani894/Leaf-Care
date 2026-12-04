import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// PlantVillage dataset disease classes
const DISEASE_CLASSES = [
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
];

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { image } = await req.json();
    
    if (!image) {
      return new Response(
        JSON.stringify({ error: 'No image provided' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY is not configured');
      return new Response(
        JSON.stringify({ error: 'AI service not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Analyzing plant leaf image with Gemini Vision...');

    const systemPrompt = `You are an expert plant pathologist AI trained on the PlantVillage dataset. Your task is to analyze plant leaf images and classify them into one of these exact disease classes:

${DISEASE_CLASSES.map((c, i) => `${i + 1}. ${c}`).join('\n')}

IMPORTANT INSTRUCTIONS:
1. Analyze the leaf image carefully for disease symptoms
2. Return ONLY ONE disease classification from the list above
3. Return the EXACT class name as shown (including underscores and special characters)
4. Estimate severity as a percentage (0-100) based on visible damage. For healthy plants (no disease), severity MUST be 0. For mildly diseased leaves use 1-39, moderately diseased 40-69, and severely diseased 70-100.
5. Provide confidence score (0-1) for your classification

Respond ONLY with valid JSON in this exact format:
{
  "disease_class": "exact_class_name_from_list",
  "confidence": 0.95,
  "severity_percent": 45,
  "analysis": "Brief description of observed symptoms"
}`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analyze this plant leaf image and classify the disease. Return JSON only.'
              },
              {
                type: 'image_url',
                image_url: { url: image }
              }
            ]
          }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Rate limit exceeded. Please try again later.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'AI credits exhausted. Please add credits.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      return new Response(
        JSON.stringify({ error: 'AI analysis failed' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const aiResponse = await response.json();
    const content = aiResponse.choices?.[0]?.message?.content;
    
    console.log('AI Response:', content);

    // Parse AI response
    let result;
    try {
      // Extract JSON from response (handle markdown code blocks)
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        result = JSON.parse(jsonMatch[0]);
      } else {
        // AI couldn't identify the image as a plant leaf
        console.warn('No JSON found - AI returned text response:', content);
        return new Response(
          JSON.stringify({ 
            error: 'Invalid image', 
            message: 'Please upload a clear image of a plant leaf. The image provided does not appear to contain a plant leaf for disease analysis.'
          }),
          { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      return new Response(
        JSON.stringify({ 
          error: 'Analysis failed', 
          message: 'Unable to analyze the image. Please try again with a clearer plant leaf image.'
        }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Check if the AI detected that this is not a plant leaf
    const analysisText = (result.analysis || '').toLowerCase();
    const isNotPlantLeaf = 
      result.confidence === 0 ||
      result.confidence < 0.1 ||
      analysisText.includes('does not contain') ||
      analysisText.includes('not a plant') ||
      analysisText.includes('not contain a plant') ||
      analysisText.includes('cannot be classified') ||
      analysisText.includes('no plant') ||
      analysisText.includes('not show a plant') ||
      analysisText.includes('irrelevant');

    if (isNotPlantLeaf) {
      console.warn('Image detected as non-plant:', result.analysis);
      return new Response(
        JSON.stringify({ 
          error: 'Invalid image', 
          message: 'Please upload a valid plant or leaf image.'
        }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate disease class
    const diseaseClass = result.disease_class;
    if (!DISEASE_CLASSES.includes(diseaseClass)) {
      console.warn('Unknown disease class returned:', diseaseClass);
      // Find closest match
      const closestMatch = DISEASE_CLASSES.find(c => 
        c.toLowerCase().includes(diseaseClass.toLowerCase()) ||
        diseaseClass.toLowerCase().includes(c.toLowerCase())
      ) || DISEASE_CLASSES[0];
      result.disease_class = closestMatch;
    }

    console.log('Prediction result:', result);

    // Force severity to 0 for healthy plants
    const isHealthy = result.disease_class.toLowerCase().includes('healthy');
    const severityPercent = isHealthy ? 0 : Math.min(100, Math.max(0, result.severity_percent || 50));

    return new Response(
      JSON.stringify({
        disease: result.disease_class,
        confidence: Math.min(1, Math.max(0, result.confidence || 0.85)),
        severity_percent: severityPercent,
        analysis: result.analysis || ''
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in predict-disease function:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred';
    return new Response(
      JSON.stringify({ error: errorMessage }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
