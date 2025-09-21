import React, { useState } from "react";
import { MapPin, Calendar, ChevronDown, ChevronUp, ExternalLink } from "lucide-react";

const ExperienceCard = ({ experience }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="group relative">
      <div className="relative p-8 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/8 to-white/4 border border-white/10 group-hover:border-cyan-400/30 transition-all duration-500">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
          <div className="text-left">
            <h3 className="text-2xl font-black text-white mb-2 group-hover:text-cyan-300 transition-colors duration-300 font-mono uppercase tracking-wide">
              {experience.position}
            </h3>
            <h4 className="text-xl text-cyan-300 mb-3 font-black font-mono uppercase">
              {experience.company}
            </h4>
          </div>
          
          <div className="flex flex-col md:items-end space-y-2 text-right">
            <div className="flex items-center justify-end space-x-2 text-slate-300">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">{experience.duration}</span>
            </div>
            {experience.location && (
              <div className="flex items-center justify-end space-x-2 text-slate-300">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{experience.location}</span>
              </div>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-300 mb-6 leading-relaxed text-justify">
          {experience.description}
        </p>

        {/* Achievements - Expandable */}
        <div className="space-y-4">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center space-x-2 text-cyan-300 hover:text-cyan-200 transition-colors duration-300"
          >
            <span className="font-black font-mono uppercase tracking-wide">KEY ACHIEVEMENTS</span>
            {isExpanded ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>

          <div className={`transition-all duration-500 overflow-hidden ${
            isExpanded ? 'max-h-96 opacity-100' : 'max-h-20 opacity-70'
          }`}>
            <ul className="space-y-3">
              {experience.achievements.map((achievement, index) => (
                <li 
                  key={index}
                  className="flex items-start space-x-3 text-slate-300"
                >
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 mt-2 flex-shrink-0"></div>
                  <span className="text-sm leading-relaxed text-justify">{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technologies */}
        <div className="mt-6 pt-6 border-t border-white/10">
          <h5 className="text-sm font-black text-slate-400 mb-3 font-mono uppercase tracking-wide">TECHNOLOGIES USED</h5>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech, index) => (
              <span 
                key={index}
                className="px-3 py-1 text-xs rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 text-cyan-200 border border-cyan-400/20 hover:border-cyan-400/40 transition-colors duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <div className="absolute top-6 right-6 mr-32">
          <button className="p-2 rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 text-cyan-300 hover:text-cyan-200 hover:scale-110 transition-all duration-300">
            <ExternalLink className="w-4 h-4" />
          </button>
        </div>

        {/* Liquid Glass Border Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none"></div>
      </div>

      {/* Floating Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-400/20 blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10 scale-105"></div>
    </div>
  );
};

export default ExperienceCard;