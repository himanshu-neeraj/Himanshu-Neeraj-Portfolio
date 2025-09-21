import React, { useEffect, useState } from "react";
import { ChevronDown, Sparkles, Zap, Cpu } from "lucide-react";

const HeroSection = ({ personalInfo }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Interactive Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-cyan-400/20 to-transparent blur-3xl transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(${mousePosition.x * 0.1}px, ${mousePosition.y * 0.1}px)`,
            left: '10%',
            top: '20%',
          }}
        />
        <div 
          className="absolute w-96 h-96 rounded-full bg-gradient-to-l from-purple-400/20 to-transparent blur-3xl transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(-${mousePosition.x * 0.15}px, -${mousePosition.y * 0.1}px)`,
            right: '10%',
            bottom: '20%',
          }}
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className={`absolute animate-float-slow opacity-30`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`,
            }}
          >
            {i % 3 === 0 && <Sparkles className="w-4 h-4 text-cyan-300" />}
            {i % 3 === 1 && <Zap className="w-3 h-3 text-purple-300" />}
            {i % 3 === 2 && <Cpu className="w-5 h-5 text-blue-300" />}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
        {/* Liquid Glass Name Container */}
        <div className={`relative mb-8 transition-all duration-2000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <div className="relative p-8 rounded-3xl backdrop-blur-2xl bg-gradient-to-br from-white/5 to-white/2 border border-white/10 shadow-2xl">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-400/10 to-purple-400/10 animate-pulse"></div>
            <h1 className="relative text-6xl md:text-8xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-200 via-blue-200 to-purple-200 animate-gradient font-mono uppercase">
              {personalInfo.name}
            </h1>
            
            {/* Holographic Overlay Effect */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-cyan-400/5 to-transparent animate-shimmer"></div>
          </div>
        </div>

        {/* Title with Typewriter Effect */}
        <div className={`mb-6 transition-all duration-2000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <h2 className="text-2xl md:text-4xl font-black text-cyan-100 mb-4 font-mono uppercase tracking-wide">
            {personalInfo.title}
          </h2>
          <p className="text-xl md:text-2xl text-slate-300 font-light italic text-center">
            "{personalInfo.tagline}"
          </p>
        </div>

        {/* Liquid Glass Info Cards */}
        <div className={`grid md:grid-cols-3 gap-6 mb-12 transition-all duration-2000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          {[
            { icon: Cpu, text: "AI Enthusiast", desc: "Exploring future tech" },
            { icon: Sparkles, text: "Creative Visionary", desc: "Innovative solutions" },
            { icon: Zap, text: "Data Analyst", desc: "Insights driven" }
          ].map((item, index) => (
            <div key={index} className="group">
              <div className="p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/8 to-white/4 border border-white/10 hover:border-cyan-400/30 transition-all duration-500 hover:translate-y-[-8px] hover:shadow-2xl">
                <item.icon className="w-8 h-8 text-cyan-300 mx-auto mb-3 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-lg font-black text-white mb-1 font-mono uppercase tracking-wide text-center">{item.text}</h3>
                <p className="text-sm text-slate-400 text-center">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className={`transition-all duration-2000 delay-1500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
          <a 
            href="#about"
            className="group inline-flex items-center space-x-3 px-8 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 hover:border-cyan-400/50 text-cyan-100 font-black transition-all duration-500 hover:translate-y-[-4px] hover:shadow-2xl font-mono uppercase tracking-wide"
          >
            <span>EXPLORE MY JOURNEY</span>
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform duration-300" />
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-cyan-400/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-cyan-400 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;