import React, { useEffect, useState } from 'react';

const TechBackgroundSlider = ({ children }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Images hero de technologies avec URLs d'images réelles
  const techHeroImages = [
    {
      name: 'Python',
      image: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?ixlib=rb-4.0.3&auto=format&fit=crop&w=2832&q=80',
      color: 'from-blue-600/20 to-yellow-400/20'
    },
    {
      name: 'JavaScript',
      image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?ixlib=rb-4.0.3&auto=format&fit=crop&w=2874&q=80',
      color: 'from-yellow-400/20 to-yellow-600/20'
    },
    {
      name: 'React',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=2870&q=80',
      color: 'from-cyan-400/20 to-blue-500/20'
    },
    {
      name: 'Node.js',
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=2834&q=80',
      color: 'from-green-500/20 to-green-700/20'
    },
    {
      name: 'Java',
      image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2940&q=80',
      color: 'from-orange-500/20 to-red-600/20'
    },
    {
      name: 'Docker',
      image: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2871&q=80',
      color: 'from-blue-500/20 to-blue-700/20'
    },
    {
      name: 'Cloud Computing',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2872&q=80',
      color: 'from-purple-500/20 to-indigo-600/20'
    },
    {
      name: 'AI & Machine Learning',
      image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2940&q=80',
      color: 'from-pink-500/20 to-purple-600/20'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % techHeroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [techHeroImages.length]);

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Hero Background Images avec effet parallax */}
      <div className="absolute inset-0">
        {techHeroImages.map((tech, index) => (
          <div
            key={tech.name}
            className={`absolute inset-0 transition-all duration-2000 ease-in-out ${
              index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            {/* Image hero en plein écran */}
            <div 
              className="absolute inset-0"
              style={{
                backgroundImage: `url(${tech.image})`,
                backgroundSize: 'contain',
                backgroundPosition: 'center center',
              }}
            />
            
            {/* Overlay de couleur tech */}
            <div className={`absolute inset-0 bg-gradient-to-br ${tech.color}`} />
            
            {/* Overlay sombre pour contraste */}
            <div className="absolute inset-0 bg-black/30" />
            
            {/* Effet parallax avec particules */}
            <div className="absolute inset-0 overflow-hidden">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 bg-white/40 rounded-full"
                  style={{
                    left: `${10 + (i * 12)}%`,
                    top: `${20 + Math.sin(i) * 40}%`,
                    animation: `parallax-float ${12 + i * 3}s ease-in-out infinite`,
                    animationDelay: `${i * 0.8}s`
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Contenu avec effet glassmorphism */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Indicateur de technologie actuelle - Hero Style */}
      <div className="absolute bottom-8 left-8 z-20">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl px-6 py-4 shadow-2xl border border-white/20">
          <div className="flex items-center space-x-4">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse" />
            <div>
              <span className="text-white font-bold text-lg tracking-wide">
                {techHeroImages[currentSlide].name}
              </span>
              <div className="text-white/70 text-sm">
                Domaine technologique
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation dots */}
      <div className="absolute bottom-8 right-8 z-20 flex space-x-3">
        {techHeroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide 
                ? 'bg-white scale-125' 
                : 'bg-white/50 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Styles CSS pour les animations parallax */}
      <style jsx>{`
        @keyframes parallax-float {
          0%, 100% { 
            transform: translateY(0px) translateX(0px) scale(1); 
            opacity: 0.4; 
          }
          25% { 
            transform: translateY(-30px) translateX(20px) scale(1.2); 
            opacity: 0.8; 
          }
          50% { 
            transform: translateY(-60px) translateX(-10px) scale(0.8); 
            opacity: 0.6; 
          }
          75% { 
            transform: translateY(-40px) translateX(30px) scale(1.1); 
            opacity: 0.7; 
          }
        }
      `}</style>
    </div>
  );
};

export default TechBackgroundSlider;
