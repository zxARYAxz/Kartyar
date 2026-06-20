import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Users, TrendingUp, Heart } from 'lucide-react';

const colors = ['#048A81', '#54C6EB', '#8A89C0', '#CDA2AB'];

export default function LandingPage() {
  const [colorIndex, setColorIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setColorIndex((prev) => (prev + 1) % colors.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const features = [
    { icon: Users, label: 'Social', description: 'Connect with like-minded people' },
    { icon: TrendingUp, label: 'Motivative', description: 'Stay motivated together' },
    { icon: Sparkles, label: 'Fun', description: 'Make productivity enjoyable' },
    { icon: Heart, label: 'Progressive', description: 'Track your growth' },
  ];

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center transition-colors duration-1000 px-4"
      style={{ backgroundColor: colors[colorIndex] }}
    >
      <div className="max-w-4xl w-full text-center space-y-12">
        <div className="space-y-4">
          <h1 className="text-white text-6xl md:text-8xl tracking-tight">
            Kartyar
          </h1>
          <p className="text-white/90 text-xl md:text-2xl">
            Your partner in productivity and growth
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {features.map((feature) => (
            <div
              key={feature.label}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 space-y-3 hover:bg-white/20 transition-all"
            >
              <feature.icon className="w-12 h-12 text-white mx-auto" />
              <h3 className="text-white">{feature.label}</h3>
              <p className="text-white/80 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/register')}
          className="bg-white text-gray-900 px-12 py-4 rounded-full hover:scale-105 transition-transform"
        >
          Join Us
        </button>
      </div>
    </div>
  );
}
