import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Cloud,
  Droplets,
  Thermometer,
  Sprout,
  Lightbulb,
  Wind,
  Sun,
  CloudRain,
  Leaf
} from 'lucide-react';

// --- Types ---
interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
}

interface SoilData {
  moisture: number;
  temp: number;
  ph: number;
}

interface CropStatus {
  health: 'Healthy' | 'Needs Water' | 'Monitoring' | 'Optimal';
  growthStage: string;
  lastChecked: string;
}

// --- Constants ---
const TIPS = [
  "Early morning is the best time for irrigation to minimize evaporation.",
  "Check for pests under the leaves of your tomato plants today.",
  "Adding organic mulch can help retain soil moisture during dry spells.",
  "Rotate your crops annually to maintain soil nutrient balance.",
  "Pruning fruit trees now will encourage better yields next season.",
  "Test your soil pH every two years for optimal nutrient uptake.",
  "Companion planting marigolds can help deter harmful insects naturally."
];

const WEATHER_CONDITIONS = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain'];

export default function App() {
  const [weather, setWeather] = useState<WeatherData>({
    temp: 24,
    condition: 'Sunny',
    humidity: 65,
    windSpeed: 12
  });

  const [soil, setSoil] = useState<SoilData>({
    moisture: 42,
    temp: 21,
    ph: 6.5
  });

  const [tipIndex, setTipIndex] = useState(0);

  // --- Effects ---
  useEffect(() => {
    const interval = setInterval(() => {
      setWeather(prev => ({
        ...prev,
        temp: +(prev.temp + (Math.random() * 0.4 - 0.2)).toFixed(1),
        humidity: Math.max(30, Math.min(90, prev.humidity + Math.floor(Math.random() * 3 - 1))),
        windSpeed: Math.max(0, prev.windSpeed + Math.floor(Math.random() * 3 - 1)),
        condition: Math.random() > 0.95
          ? WEATHER_CONDITIONS[Math.floor(Math.random() * WEATHER_CONDITIONS.length)]
          : prev.condition
      }));

      setSoil(prev => ({
        ...prev,
        moisture: Math.max(10, Math.min(100, prev.moisture + (Math.random() * 0.6 - 0.3))),
        temp: +(prev.temp + (Math.random() * 0.2 - 0.1)).toFixed(1)
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const tipInterval = setInterval(() => {
      setTipIndex(prev => (prev + 1) % TIPS.length);
    }, 10000);
    return () => clearInterval(tipInterval);
  }, []);

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'Sunny': return <Sun className="text-yellow-500" />;
      case 'Partly Cloudy': return <Cloud className="text-gray-400" />;
      case 'Cloudy': return <Cloud className="text-gray-500" />;
      case 'Light Rain': return <CloudRain className="text-blue-400" />;
      default: return <Sun className="text-yellow-500" />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center pb-20">

      {/* Header */}
      <header className="w-full py-12 px-6 text-center bg-white border-b">
        <Leaf className="w-10 h-10 text-green-600 mb-4 mx-auto" />
        <h1 className="text-5xl font-bold text-green-700">Verdant Acres</h1>
      </header>

      {/* Main */}
      <main className="w-full max-w-4xl px-6 mt-12 space-y-12">

        {/* Weather */}
        <section>
          <h2 className="text-2xl font-semibold text-center">Weather</h2>
          <div className="bg-white p-6 rounded-xl shadow mt-4 text-center">
            <div className="text-3xl">{weather.temp}°C</div>
            <div>{weather.condition}</div>
          </div>
        </section>

        {/* Soil */}
        <section>
          <h2 className="text-2xl font-semibold text-center">Soil</h2>
          <div className="bg-white p-6 rounded-xl shadow mt-4 text-center">
            Moisture: {soil.moisture.toFixed(1)}%
          </div>
        </section>

        {/* Tips */}
        <section>
          <h2 className="text-2xl font-semibold text-center">Tip</h2>
          <div className="bg-white p-6 rounded-xl shadow mt-4 text-center italic">
            {TIPS[tipIndex]}
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-10 text-gray-400 text-sm text-center">
        © 2026 Verdant Acres
      </footer>

      {/* Hidden Signals */}
      <div style={{ display: "none" }}>
        {`ZWEI{T04=}`}
      </div>

      <div style={{ display: "none" }}>
        {`ZWEI{V1JPTkc=}`}
      </div>

    </div>
  );
}