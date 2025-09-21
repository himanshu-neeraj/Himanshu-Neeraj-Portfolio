import React from "react";
import { Brain, BarChart3, Palette, Code2, Zap, Cpu, Database, Layers } from "lucide-react";

const SkillCard = ({ skill, delay = 0 }) => {
  const getIcon = (iconName) => {
    const icons = {
      Brain,
      BarChart3,
      Palette,
      Code2,
      Zap,
      Cpu,
      Database,
      Layers
    };
    const Icon = icons[iconName] || Brain;
    return Icon;
  };

  const Icon = getIcon(skill.icon);

  return (
    <div 
      className={`group transform transition-all duration-700 hover:translate-y-[-8px]`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="relative p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/8 to-white/4 border border-white/10 group-hover:border-cyan-400/30 transition-all duration-500 h-full">
        
        {/* Icon */}
        <div className="mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-400/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Icon className="w-6 h-6 text-cyan-300" />
          </div>
        </div>

        {/* Category Title */}
        <h3 className="text-lg font-black text-white mb-4 group-hover:text-cyan-300 transition-colors duration-300 font-mono uppercase tracking-wide">
          {skill.category}
        </h3>

        {/* Skills List */}
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {skill.items.map((item, index) => (
            <div 
              key={index}
              className="text-xs text-slate-300 p-2 rounded-lg bg-gradient-to-r from-cyan-500/5 to-purple-500/5 border border-cyan-400/10 hover:border-cyan-400/20 transition-all duration-300 hover:translate-x-1 text-justify"
            >
              {item}
            </div>
          ))}
        </div>

        {/* Skill Count Badge */}
        <div className="absolute top-4 right-4 w-6 h-6 rounded-full bg-gradient-to-r from-cyan-400/30 to-purple-400/30 flex items-center justify-center text-xs text-white font-medium">
          {skill.items.length}
        </div>

        {/* Liquid Glass Border Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none"></div>
      </div>

      {/* Floating Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-400/20 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10 scale-105"></div>
    </div>
  );
};

export default SkillCard;