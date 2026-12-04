export interface DiseaseInfo {
  name: string;
  plant: string;
  cause: string;
  cure: string;
}

export const diseaseDatabase: Record<string, DiseaseInfo> = {
  "Apple___Apple_scab": {
    name: "Apple Scab",
    plant: "Apple",
    cause: "Caused by the fungus Venturia inaequalis. Thrives in cool, wet spring weather. Spreads through rain splash and wind-blown spores.",
    cure: "Remove infected leaves. Apply fungicides containing captan or myclobutanil. Improve air circulation. Choose resistant varieties. Apply preventive sprays in early spring."
  },
  "Apple___Black_rot": {
    name: "Apple Black Rot",
    plant: "Apple",
    cause: "Caused by the fungus Botryosphaeria obtusa. Favored by warm, humid conditions. Spreads through wounds and natural openings.",
    cure: "Prune out infected branches. Remove mummified fruits. Apply fungicides like thiophanate-methyl or captan. Maintain tree vigor through proper fertilization."
  },
  "Apple___Cedar_apple_rust": {
    name: "Apple Cedar Rust",
    plant: "Apple",
    cause: "Caused by the fungus Gymnosporangium juniperi-virginianae. Requires both apple and eastern red cedar to complete its life cycle.",
    cure: "Remove nearby cedar trees if possible. Apply fungicides containing myclobutanil or mancozeb. Use resistant apple varieties. Treat preventively in spring."
  },
  "Apple___healthy": {
    name: "Healthy Apple",
    plant: "Apple",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Continue regular care: proper watering, balanced fertilization, and routine monitoring for pests and diseases."
  },
  "Blueberry___healthy": {
    name: "Healthy Blueberry",
    plant: "Blueberry",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Maintain acidic soil (pH 4.5-5.5), ensure adequate water, mulch, and monitor for pests regularly."
  },
  "Cherry_(including_sour)___Powdery_mildew": {
    name: "Cherry Powdery Mildew",
    plant: "Cherry",
    cause: "Caused by the fungus Podosphaera clandestina. Thrives in warm days and cool nights. Spreads through wind-borne spores.",
    cure: "Apply sulfur or potassium bicarbonate sprays. Improve air circulation through pruning. Remove infected shoots. Apply fungicides in early season."
  },
  "Cherry_(including_sour)___healthy": {
    name: "Healthy Cherry",
    plant: "Cherry",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Maintain regular pruning, adequate watering, and monitor for bacterial and fungal diseases."
  },
  "Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot": {
    name: "Corn Gray Leaf Spot",
    plant: "Corn",
    cause: "Caused by the fungus Cercospora zeae-maydis. Favored by warm, humid conditions and extended leaf wetness.",
    cure: "Use resistant hybrids. Rotate crops. Apply fungicides containing azoxystrobin or propiconazole. Reduce plant density for better air circulation."
  },
  "Corn_(maize)___Common_rust_": {
    name: "Corn Common Rust",
    plant: "Corn",
    cause: "Caused by the fungus Puccinia sorghi. Spreads through wind-borne spores. Favored by cool temperatures (60-70°F) and high humidity.",
    cure: "Plant resistant hybrids. Apply fungicides if severe. Usually doesn't require treatment in most cases. Monitor early in season."
  },
  "Corn_(maize)___Northern_Leaf_Blight": {
    name: "Corn Northern Leaf Blight",
    plant: "Corn",
    cause: "Caused by the fungus Exserohilum turcicum. Favored by moderate temperatures and high humidity. Spreads through infected crop residue.",
    cure: "Use resistant hybrids. Rotate crops with non-host plants. Apply fungicides containing strobilurins or triazoles. Bury crop residue after harvest."
  },
  "Corn_(maize)___healthy": {
    name: "Healthy Corn",
    plant: "Corn",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Maintain adequate nitrogen, proper spacing, and monitor for pests and diseases throughout growing season."
  },
  "Grape___Black_rot": {
    name: "Grape Black Rot",
    plant: "Grape",
    cause: "Caused by the fungus Guignardia bidwellii. Spreads during warm, wet weather. Overwinters in mummified berries and infected canes.",
    cure: "Remove mummified fruit and infected canes. Apply fungicides containing myclobutanil or captan. Spray from bud break through harvest."
  },
  "Grape___Esca_(Black_Measles)": {
    name: "Grape Black Measles (Esca)",
    plant: "Grape",
    cause: "Caused by a complex of fungi including Phaeomoniella chlamydospora. Enters through pruning wounds. Associated with vine stress.",
    cure: "No effective cure. Delay pruning until late winter. Protect pruning wounds with sealant. Remove infected vines. Manage vine stress with proper irrigation."
  },
  "Grape___Leaf_blight_(Isariopsis_Leaf_Spot)": {
    name: "Grape Leaf Blight",
    plant: "Grape",
    cause: "Caused by the fungus Pseudocercospora vitis. Favored by warm, humid conditions and poor air circulation.",
    cure: "Improve air circulation through canopy management. Apply copper-based fungicides or mancozeb. Remove infected leaves. Avoid overhead irrigation."
  },
  "Grape___healthy": {
    name: "Healthy Grape",
    plant: "Grape",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Continue proper pruning, adequate spacing for air flow, and preventive fungicide program during growing season."
  },
  "Orange___Haunglongbing_(Citrus_greening)": {
    name: "Orange Huanglongbing (Citrus Greening)",
    plant: "Orange",
    cause: "Caused by bacteria (Candidatus Liberibacter) spread by Asian citrus psyllid insects. One of the most devastating citrus diseases.",
    cure: "No cure available. Remove infected trees immediately. Control psyllid vectors with insecticides. Use disease-free nursery stock. Plant resistant varieties if available."
  },
  "Peach___Bacterial_spot": {
    name: "Peach Bacterial Spot",
    plant: "Peach",
    cause: "Caused by the bacterium Xanthomonas arboricola pv. pruni. Spreads through rain splash and wind. Enters through natural openings.",
    cure: "Apply copper-based bactericides during dormancy and early season. Use resistant varieties. Avoid overhead irrigation. Prune to improve air circulation."
  },
  "Peach___healthy": {
    name: "Healthy Peach",
    plant: "Peach",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Maintain proper pruning, thinning of fruit, adequate nutrition, and preventive spray program for diseases and pests."
  },
  "Pepper,_bell___Bacterial_spot": {
    name: "Bell Pepper Bacterial Spot",
    plant: "Bell Pepper",
    cause: "Caused by Xanthomonas bacteria. Spreads through water splash, contaminated tools, and infected seeds. Thrives in warm, humid conditions.",
    cure: "Use disease-free seeds. Apply copper-based bactericides. Remove infected plants. Rotate crops. Avoid overhead watering. Disinfect tools between plants."
  },
  "Pepper,_bell___healthy": {
    name: "Healthy Bell Pepper",
    plant: "Bell Pepper",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Maintain consistent watering, adequate calcium, proper spacing, and monitor for pests and diseases."
  },
  "Potato___Early_blight": {
    name: "Potato Early Blight",
    plant: "Potato",
    cause: "Caused by the fungus Alternaria solani. Favored by warm temperatures and high humidity. Common in stressed plants with low nitrogen.",
    cure: "Apply fungicides containing chlorothalonil or mancozeb. Maintain adequate nitrogen. Remove infected leaves. Rotate crops. Use certified disease-free seed potatoes."
  },
  "Potato___Late_blight": {
    name: "Potato Late Blight",
    plant: "Potato",
    cause: "Caused by the oomycete Phytophthora infestans. Thrives in cool, wet conditions. Spreads rapidly through wind and rain splash. The same pathogen that caused the Irish potato famine.",
    cure: "Apply fungicides containing chlorothalonil, mancozeb, or copper. Remove infected plants immediately. Ensure good air circulation. Use resistant varieties. Avoid overhead irrigation."
  },
  "Potato___healthy": {
    name: "Healthy Potato",
    plant: "Potato",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Use certified seed potatoes, maintain proper hilling, adequate water, and monitor for late blight regularly."
  },
  "Raspberry___healthy": {
    name: "Healthy Raspberry",
    plant: "Raspberry",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Prune out old canes after fruiting, maintain good air circulation, adequate water, and monitor for diseases."
  },
  "Soybean___healthy": {
    name: "Healthy Soybean",
    plant: "Soybean",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Maintain proper row spacing, crop rotation, and monitor for pests and diseases throughout season."
  },
  "Squash___Powdery_mildew": {
    name: "Squash Powdery Mildew",
    plant: "Squash",
    cause: "Caused by fungi Podosphaera xanthii and Erysiphe cichoracearum. Thrives in warm, dry conditions with high humidity at night.",
    cure: "Apply sulfur or potassium bicarbonate sprays. Use resistant varieties. Improve air circulation. Apply neem oil or horticultural oils. Remove severely infected leaves."
  },
  "Strawberry___Leaf_scorch": {
    name: "Strawberry Leaf Scorch",
    plant: "Strawberry",
    cause: "Caused by the fungus Diplocarpon earlianum. Spreads through water splash. Favored by warm, wet conditions.",
    cure: "Remove infected leaves. Apply fungicides containing captan or copper. Improve air circulation. Avoid overhead watering. Use resistant varieties."
  },
  "Strawberry___healthy": {
    name: "Healthy Strawberry",
    plant: "Strawberry",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Remove old leaves after harvest, maintain adequate spacing, avoid wetting foliage, and monitor for diseases."
  },
  "Tomato___Bacterial_spot": {
    name: "Tomato Bacterial Spot",
    plant: "Tomato",
    cause: "Caused by Xanthomonas bacteria. Spreads through contaminated seeds, water splash, and tools. Thrives in warm, humid conditions.",
    cure: "Use disease-free seeds and transplants. Apply copper-based bactericides. Remove infected plants. Rotate crops. Avoid overhead watering. Disinfect tools."
  },
  "Tomato___Early_blight": {
    name: "Tomato Early Blight",
    plant: "Tomato",
    cause: "Caused by the fungus Alternaria solani. Favored by warm, humid conditions. Common in older leaves and stressed plants.",
    cure: "Apply fungicides containing chlorothalonil or copper. Remove infected lower leaves. Mulch to prevent soil splash. Stake plants for air circulation. Rotate crops."
  },
  "Tomato___Late_blight": {
    name: "Tomato Late Blight",
    plant: "Tomato",
    cause: "Caused by the oomycete Phytophthora infestans. Thrives in cool, wet conditions with high humidity. Spreads rapidly through water splash and wind.",
    cure: "Remove infected leaves immediately. Apply copper-based fungicides or organic treatments like neem oil. Improve air circulation. Avoid overhead watering. Apply preventive fungicide in humid weather."
  },
  "Tomato___Leaf_Mold": {
    name: "Tomato Leaf Mold",
    plant: "Tomato",
    cause: "Caused by the fungus Passalora fulva (formerly Fulvia fulva). Thrives in high humidity (above 85%) and moderate temperatures. Common in greenhouses.",
    cure: "Improve air circulation and reduce humidity. Remove infected leaves. Apply fungicides containing chlorothalonil or copper. Space plants properly. Avoid overhead watering."
  },
  "Tomato___Septoria_leaf_spot": {
    name: "Tomato Septoria Leaf Spot",
    plant: "Tomato",
    cause: "Caused by the fungus Septoria lycopersici. Spreads through water splash and infected plant debris. Favored by wet, humid conditions.",
    cure: "Remove infected lower leaves. Apply fungicides containing chlorothalonil or copper. Mulch to prevent soil splash. Stake plants. Rotate crops. Avoid wetting foliage."
  },
  "Tomato___Spider_mites Two-spotted_spider_mite": {
    name: "Tomato Two-Spotted Spider Mite",
    plant: "Tomato",
    cause: "Caused by Tetranychus urticae, a tiny arachnid pest. Thrives in hot, dry conditions. Feeds by piercing cells and sucking plant juices.",
    cure: "Spray plants with strong water stream. Apply insecticidal soap or neem oil. Introduce predatory mites. Keep plants well-watered. Use miticides if severe."
  },
  "Tomato___Target_Spot": {
    name: "Tomato Target Spot",
    plant: "Tomato",
    cause: "Caused by the fungus Corynespora cassiicola. Spreads through wind and water splash. Favored by warm, humid conditions and prolonged leaf wetness.",
    cure: "Apply fungicides containing chlorothalonil or copper. Remove infected leaves. Improve air circulation. Avoid overhead irrigation. Rotate crops."
  },
  "Tomato___Tomato_Yellow_Leaf_Curl_Virus": {
    name: "Tomato Yellow Leaf Curl Virus",
    plant: "Tomato",
    cause: "Caused by a virus spread by whiteflies (Bemisia tabaci). One of the most damaging tomato diseases worldwide. Cannot be cured once infected.",
    cure: "No cure available. Remove infected plants immediately. Control whitefly vectors with insecticides or yellow sticky traps. Use resistant varieties. Plant reflective mulches. Screen greenhouses."
  },
  "Tomato___Tomato_mosaic_virus": {
    name: "Tomato Mosaic Virus",
    plant: "Tomato",
    cause: "Caused by Tomato mosaic virus (ToMV). Extremely contagious. Spreads through contaminated hands, tools, and plant contact. Very stable virus.",
    cure: "No cure available. Remove and destroy infected plants. Disinfect tools with bleach solution. Wash hands thoroughly. Use resistant varieties. Don't smoke near plants (virus in tobacco)."
  },
  "Tomato___healthy": {
    name: "Healthy Tomato",
    plant: "Tomato",
    cause: "No disease detected. Plant appears healthy.",
    cure: "Continue proper watering, adequate spacing, support with stakes or cages, and monitor regularly for pests and diseases."
  }
};

export const getAllDiseaseClasses = (): string[] => {
  return Object.keys(diseaseDatabase);
};

export const getDiseaseInfo = (diseaseKey: string): DiseaseInfo | null => {
  return diseaseDatabase[diseaseKey] || null;
};

export const getRandomDisease = (): { key: string; info: DiseaseInfo } => {
  const keys = getAllDiseaseClasses();
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  return { key: randomKey, info: diseaseDatabase[randomKey] };
};
