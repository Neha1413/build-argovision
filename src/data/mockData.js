// AgroVision Analytics Comprehensive Mock Dataset

export const farmOverviewStats = {
  totalFields: 18,
  activeSensors: 142,
  totalAreaHectares: 485,
  avgSoilMoisture: 68.4, // %
  avgTemperature: 24.2, // °C
  avgNitrogen: 145, // mg/kg
  avgPhosphorus: 48, // mg/kg
  avgPotassium: 210, // mg/kg
  overallHealthScore: 92, // out of 100
  weatherStatus: "Optimal Growth",
  waterConsumptionToday: "14,200 L",
  estimatedYieldIncrease: "+18.4%"
};

export const fieldsData = [
  {
    id: "FLD-101",
    name: "Emerald Valley Sector A",
    cropType: "Organic Corn",
    areaHectares: 45,
    location: "North Basin - Sector 1",
    status: "Healthy",
    healthScore: 95,
    moisturePercent: 72,
    tempCelsius: 23.5,
    nitrogenLevel: 160,
    phosphorusLevel: 52,
    potassiumLevel: 220,
    phLevel: 6.8,
    lastIrrigated: "2 hours ago",
    sensorCount: 16,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    coordinates: "37.7749° N, 122.4194° W",
    sensorStatus: "Online",
    irrigationNeeded: false
  },
  {
    id: "FLD-102",
    name: "Sunrise Golden Barley",
    cropType: "Winter Wheat",
    areaHectares: 60,
    location: "East Ridge Plot",
    status: "Attention",
    healthScore: 78,
    moisturePercent: 54,
    tempCelsius: 27.8,
    nitrogenLevel: 110,
    phosphorusLevel: 38,
    potassiumLevel: 180,
    phLevel: 6.2,
    lastIrrigated: "18 hours ago",
    sensorCount: 22,
    image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80",
    coordinates: "37.7833° N, 122.4167° W",
    sensorStatus: "Online",
    irrigationNeeded: true
  },
  {
    id: "FLD-103",
    name: "Highland Vineyard Sector 4",
    cropType: "Pinot Noir Grapes",
    areaHectares: 32,
    location: "South Terrace",
    status: "Healthy",
    healthScore: 98,
    moisturePercent: 68,
    tempCelsius: 22.1,
    nitrogenLevel: 155,
    phosphorusLevel: 50,
    potassiumLevel: 240,
    phLevel: 7.1,
    lastIrrigated: "4 hours ago",
    sensorCount: 14,
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    coordinates: "37.7651° N, 122.4201° W",
    sensorStatus: "Online",
    irrigationNeeded: false
  },
  {
    id: "FLD-104",
    name: "Riverbed Soybean Basin",
    cropType: "Soybean High-Yield",
    areaHectares: 50,
    location: "West Floodplain",
    status: "Critical",
    healthScore: 62,
    moisturePercent: 42,
    tempCelsius: 31.2,
    nitrogenLevel: 95,
    phosphorusLevel: 28,
    potassiumLevel: 150,
    phLevel: 5.8,
    lastIrrigated: "36 hours ago",
    sensorCount: 18,
    image: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&w=800&q=80",
    coordinates: "37.7512° N, 122.4310° W",
    sensorStatus: "Warning",
    irrigationNeeded: true
  },
  {
    id: "FLD-105",
    name: "Pinecrest Citrus Grove",
    cropType: "Valencia Oranges",
    areaHectares: 75,
    location: "Central Orchard",
    status: "Healthy",
    healthScore: 91,
    moisturePercent: 70,
    tempCelsius: 24.0,
    nitrogenLevel: 148,
    phosphorusLevel: 46,
    potassiumLevel: 215,
    phLevel: 6.5,
    lastIrrigated: "1 hour ago",
    sensorCount: 28,
    image: "https://images.unsplash.com/photo-1534710961216-75c88202f43e?auto=format&fit=crop&w=800&q=80",
    coordinates: "37.7901° N, 122.4012° W",
    sensorStatus: "Online",
    irrigationNeeded: false
  },
  {
    id: "FLD-106",
    name: "Meadowland Sunflower Belt",
    cropType: "Hybrid Sunflowers",
    areaHectares: 28,
    location: "North West Plain",
    status: "Healthy",
    healthScore: 89,
    moisturePercent: 65,
    tempCelsius: 25.4,
    nitrogenLevel: 140,
    phosphorusLevel: 44,
    potassiumLevel: 200,
    phLevel: 6.7,
    lastIrrigated: "6 hours ago",
    sensorCount: 10,
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=800&q=80",
    coordinates: "37.8012° N, 122.4150° W",
    sensorStatus: "Online",
    irrigationNeeded: false
  }
];

export const moistureTrendData = {
  hourly: [
    { time: "00:00", fieldA: 65, fieldB: 58, fieldC: 70, target: 65 },
    { time: "03:00", fieldA: 64, fieldB: 57, fieldC: 69, target: 65 },
    { time: "06:00", fieldA: 78, fieldB: 68, fieldC: 76, target: 65 }, // Irrigation spike
    { time: "09:00", fieldA: 75, fieldB: 64, fieldC: 74, target: 65 },
    { time: "12:00", fieldA: 71, fieldB: 59, fieldC: 71, target: 65 },
    { time: "15:00", fieldA: 68, fieldB: 55, fieldC: 68, target: 65 },
    { time: "18:00", fieldA: 72, fieldB: 60, fieldC: 70, target: 65 },
    { time: "21:00", fieldA: 70, fieldB: 57, fieldC: 69, target: 65 },
  ],
  weekly: [
    { day: "Mon", moisture: 64, evapotranspiration: 4.2, rainfall: 0 },
    { day: "Tue", moisture: 62, evapotranspiration: 4.8, rainfall: 0 },
    { day: "Wed", moisture: 78, evapotranspiration: 3.1, rainfall: 14 },
    { day: "Thu", moisture: 75, evapotranspiration: 3.8, rainfall: 2 },
    { day: "Fri", moisture: 71, evapotranspiration: 4.5, rainfall: 0 },
    { day: "Sat", moisture: 68, evapotranspiration: 4.6, rainfall: 0 },
    { day: "Sun", moisture: 73, evapotranspiration: 3.9, rainfall: 8 },
  ],
  monthly: [
    { week: "Wk 1", avgMoisture: 65, optimalMin: 60, optimalMax: 80 },
    { week: "Wk 2", avgMoisture: 71, optimalMin: 60, optimalMax: 80 },
    { week: "Wk 3", avgMoisture: 68, optimalMin: 60, optimalMax: 80 },
    { week: "Wk 4", avgMoisture: 74, optimalMin: 60, optimalMax: 80 },
  ]
};

export const temperatureTrendData = {
  hourly: [
    { time: "06:00", ambientTemp: 18.2, soilTemp: 16.5, heatIndex: 18 },
    { time: "09:00", ambientTemp: 22.4, soilTemp: 19.8, heatIndex: 23 },
    { time: "12:00", ambientTemp: 27.6, soilTemp: 24.1, heatIndex: 29 },
    { time: "15:00", ambientTemp: 29.1, soilTemp: 25.8, heatIndex: 31 },
    { time: "18:00", ambientTemp: 24.8, soilTemp: 23.0, heatIndex: 25 },
    { time: "21:00", ambientTemp: 20.3, soilTemp: 20.1, heatIndex: 20 },
  ],
  forecast: [
    { day: "Today", maxTemp: 29, minTemp: 17, status: "Sunny" },
    { day: "Tomorrow", maxTemp: 31, minTemp: 19, status: "Partly Cloudy" },
    { day: "Wed", maxTemp: 26, minTemp: 16, status: "Rain Showers" },
    { day: "Thu", maxTemp: 24, minTemp: 14, status: "Clear" },
    { day: "Fri", maxTemp: 27, minTemp: 16, status: "Sunny" },
    { day: "Sat", maxTemp: 30, minTemp: 18, status: "Hot" },
    { day: "Sun", maxTemp: 28, minTemp: 17, status: "Optimal" },
  ]
};

export const npkData = {
  fieldComparison: [
    { fieldName: "Emerald Sector A", nitrogen: 160, phosphorus: 52, potassium: 220, targetN: 150, targetP: 50, targetK: 200 },
    { fieldName: "Sunrise Barley", nitrogen: 110, phosphorus: 38, potassium: 180, targetN: 150, targetP: 50, targetK: 200 },
    { fieldName: "Highland Vineyard", nitrogen: 155, phosphorus: 50, potassium: 240, targetN: 150, targetP: 50, targetK: 200 },
    { fieldName: "Riverbed Soybean", nitrogen: 95,  phosphorus: 28, potassium: 150, targetN: 150, targetP: 50, targetK: 200 },
    { fieldName: "Pinecrest Citrus", nitrogen: 148, phosphorus: 46, potassium: 215, targetN: 150, targetP: 50, targetK: 200 },
  ],
  radarData: [
    { subject: 'Nitrogen (N)', Current: 145, Ideal: 150, CriticalLimit: 90 },
    { subject: 'Phosphorus (P)', Current: 48, Ideal: 50, CriticalLimit: 25 },
    { subject: 'Potassium (K)', Current: 210, Ideal: 200, CriticalLimit: 120 },
    { subject: 'pH Balance', Current: 92, Ideal: 90, CriticalLimit: 60 },
    { subject: 'Organic Matter', Current: 88, Ideal: 85, CriticalLimit: 50 },
    { subject: 'Micro-Nutrients', Current: 95, Ideal: 90, CriticalLimit: 55 },
  ]
};

export const weatherData = {
  location: "Central Valley Research Station, CA",
  currentTemp: 24,
  condition: "Partly Cloudy",
  humidity: 58, // %
  windSpeed: "14 km/h",
  windDirection: "NW",
  rainChance: 12, // %
  uvIndex: "6 (Moderate)",
  pressure: "1014 hPa",
  sunrise: "06:14 AM",
  sunset: "08:22 PM",
  airQuality: "Good (32 AQI)",
  hourlyForecast: [
    { time: "12 PM", temp: 24, icon: "Sun", rain: "0%" },
    { time: "01 PM", temp: 26, icon: "Sun", rain: "5%" },
    { time: "02 PM", temp: 27, icon: "CloudSun", rain: "10%" },
    { time: "03 PM", temp: 28, icon: "Sun", rain: "0%" },
    { time: "04 PM", temp: 27, icon: "Sun", rain: "0%" },
    { time: "05 PM", temp: 25, icon: "Cloud", rain: "15%" },
    { time: "06 PM", temp: 23, icon: "CloudRain", rain: "40%" },
  ],
  weeklyForecast: [
    { day: "Today", condition: "Sunny", high: 28, low: 17, icon: "Sun", rain: 10 },
    { day: "Tue", condition: "Partly Cloudy", high: 30, low: 19, icon: "CloudSun", rain: 20 },
    { day: "Wed", condition: "Thunderstorms", high: 24, low: 15, icon: "CloudRain", rain: 85 },
    { day: "Thu", condition: "Clear Sky", high: 25, low: 14, icon: "Sun", rain: 0 },
    { day: "Fri", condition: "Breezy", high: 27, low: 16, icon: "Wind", rain: 5 },
    { day: "Sat", condition: "Warm & Sunny", high: 31, low: 18, icon: "Sun", rain: 0 },
    { day: "Sun", condition: "Scatter Clouds", high: 29, low: 17, icon: "CloudSun", rain: 15 },
  ]
};

export const aiRecommendations = [
  {
    id: "AI-101",
    fieldId: "FLD-104",
    fieldName: "Riverbed Soybean Basin",
    type: "Low Moisture Warning",
    severity: "Critical",
    impactScore: "High Risk",
    title: "Schedule Emergency Irrigation",
    description: "Soil moisture dropped to 42% in root zone 2. High ambient temp (31.2°C) is accelerating evapotranspiration.",
    recommendedAction: "Apply 25mm drip irrigation during low sun hours (19:00 - 22:00).",
    waterSavings: "Estimated 1,800L saved vs broadcast",
    badgeColor: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
  },
  {
    id: "AI-102",
    fieldId: "FLD-102",
    fieldName: "Sunrise Golden Barley",
    type: "Nitrogen Deficiency",
    severity: "Warning",
    impactScore: "Yield Impact: -8%",
    title: "Nitrogen Enrichment Required",
    description: "Nitrogen levels are 26% below optimum threshold for reproductive growth phase.",
    recommendedAction: "Foliar application of Liquid N (28-0-0) at 12kg/ha recommended within 48h.",
    yieldBoost: "Potential +12% yield recovery",
    badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
  },
  {
    id: "AI-103",
    fieldId: "FLD-103",
    fieldName: "Highland Vineyard Sector 4",
    type: "Optimal Condition",
    severity: "Healthy",
    impactScore: "Peak Quality",
    title: "Microclimate Balance Achieved",
    description: "Vineyard soil moisture (68%) and Potassium ratio are perfectly balanced for sugar concentration.",
    recommendedAction: "Maintain current automated moisture sensor thresholds. No action required.",
    brixForecast: "Brix Index +1.4°",
    badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
  }
];

export const reportsList = [
  {
    id: "REP-2026-001",
    title: "Q2 Soil Health & Nutrient Balance Audit",
    category: "NPK & Soil Chemistry",
    generatedDate: "2026-07-24",
    author: "Dr. Elena Rostova",
    fileSize: "4.8 MB",
    status: "Verified",
    format: "PDF",
    downloadCount: 42
  },
  {
    id: "REP-2026-002",
    title: "Monthly Water Consumption & Irrigation Efficiency",
    category: "Hydrology",
    generatedDate: "2026-07-20",
    author: "AI Telemetry System",
    fileSize: "2.4 MB",
    status: "Automated",
    format: "CSV",
    downloadCount: 128
  },
  {
    id: "REP-2026-003",
    title: "Riverbed Basin Drought Risk Mitigation Analysis",
    category: "Microclimate",
    generatedDate: "2026-07-15",
    author: "Agronomy Advisory Board",
    fileSize: "8.1 MB",
    status: "Action Required",
    format: "PDF",
    downloadCount: 19
  },
  {
    id: "REP-2026-004",
    title: "Full Farm Yield Prediction & Crop Viability 2026",
    category: "Yield Analytics",
    generatedDate: "2026-07-01",
    author: "AgroVision AI Engine",
    fileSize: "12.3 MB",
    status: "Verified",
    format: "PDF",
    downloadCount: 95
  }
];

export const notificationsList = [
  {
    id: "NT-1",
    title: "Critical Soil Moisture Drop",
    message: "Riverbed Soybean Basin moisture fell below critical threshold (42%).",
    timestamp: "10 mins ago",
    category: "Alert",
    priority: "High",
    read: false
  },
  {
    id: "NT-2",
    title: "Automated Irrigation Completed",
    message: "Emerald Valley Sector A received 15mm irrigationcycle successfully.",
    timestamp: "1 hour ago",
    category: "System",
    priority: "Normal",
    read: false
  },
  {
    id: "NT-3",
    title: "AI Agronomist Recommendation",
    message: "New Nitrogen application schedule available for Sunrise Golden Barley.",
    timestamp: "3 hours ago",
    category: "AI Insight",
    priority: "Normal",
    read: true
  },
  {
    id: "NT-4",
    title: "Rain Sensor Triggered",
    message: "Precipitation (14mm) detected in North Basin. Irrigation paused.",
    timestamp: "Yesterday",
    category: "Weather",
    priority: "Low",
    read: true
  }
];

export const userProfileData = {
  name: "Dr. Marcus Vance",
  title: "Chief Agronomist & Farm Operations Director",
  email: "marcus.vance@agrovision.io",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
  organization: "AgroVision Bio-Tech Systems",
  location: "Sacramento Valley, California, USA",
  phone: "+1 (555) 382-9901",
  bio: "Specializing in precision agronomical sensors, soil microbiology analytics, and automated drip fertigation frameworks with 14+ years experience.",
  achievements: [
    { title: "Zero Water Waste Award 2025", icon: "Trophy" },
    { title: "Precision Farm Pioneer", icon: "Award" },
    { title: "100+ Sensor Fleet Master", icon: "Zap" }
  ],
  stats: {
    fieldsManaged: 18,
    sensorsActive: 142,
    yieldIncreaseTotal: "+22.4%",
    waterSavedLiters: "1.4M L"
  },
  activityLog: [
    { action: "Updated moisture alert threshold for Sector A", time: "2 hours ago" },
    { action: "Exported Q2 Soil Chemistry Report", time: "Yesterday" },
    { action: "Configured AI Irrigation Automation Workflow", time: "3 days ago" }
  ]
};

export const helpFaqs = [
  {
    q: "How does AgroVision measure Soil Moisture & NPK levels in real time?",
    a: "AgroVision integrates multi-depth Capacitance Soil Moisture sensors and Optical Spectroscopy NPK probes deployed in field clusters. Data is transmitted via LoRaWAN/Cellular telemetry to our cloud AI engine every 15 minutes."
  },
  {
    q: "Can I connect third-party weather sensors or irrigation controllers?",
    a: "Yes! AgroVision features universal open API connectors for WeatherFlow, Davis Instruments, John Deere Operations Center, and major solenoid drip valves."
  },
  {
    q: "How accurate are the AI yield and drought predictions?",
    a: "Our machine learning models combine 10-year localized satellite imagery (Sentinel-2/Landsat) with hyper-local soil telemetry, achieving over 94.6% prediction accuracy for major grain and fruit crops."
  },
  {
    q: "How do I export PDF and CSV reports for environmental compliance?",
    a: "Navigate to the Reports page, filter by date range or field category, and click 'Export PDF' or 'Export CSV'. Custom scheduled email reports can also be set up in Settings."
  }
];
