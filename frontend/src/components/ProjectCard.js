import React, { useState } from "react";
import { ExternalLink, Github, Play, Pause } from "lucide-react";

const ProjectCard = ({ project, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10';
      case 'In Progress': return 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10';
      case 'Prototype': return 'text-purple-300 border-purple-400/30 bg-purple-400/10';
      case 'Research': return 'text-amber-300 border-amber-400/30 bg-amber-400/10';
      default: return 'text-slate-300 border-slate-400/30 bg-slate-400/10';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Data Analytics': return '📊';
      case 'Creative AI': return '🎨';
      case 'AI Development': return '🧠';
      case 'Video Technology': return '🎬';
      case 'Market Analytics': return '📈';
      case 'Future Interfaces': return '🔮';
      default: return '💫';
    }
  };

  return (
    <div 
      className={`group relative transform transition-all duration-700 hover:translate-y-[-12px]`}
      style={{ animationDelay: `${delay}s` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main Card */}
      <div className="relative overflow-hidden rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/8 to-white/4 border border-white/10 group-hover:border-cyan-400/30 transition-all duration-500">
        
        {/* Image Container */}
        <div className="relative aspect-video overflow-hidden">
          <img 
            src={project.image}
            alt={project.title}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
          />
          
          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
          
          {/* Status Badge */}
          <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium border backdrop-blur-sm ${getStatusColor(project.status)}`}>
            {project.status}
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium bg-black/50 text-white backdrop-blur-sm border border-white/20">
            {getCategoryIcon(project.category)} {project.category}
          </div>

          {/* Hover Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex space-x-4">
                <a 
                  href={project.link}
                  className="p-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30 transition-all duration-300 hover:scale-110"
                >
                  <ExternalLink className="w-5 h-5" />
                </a>
                <button className="p-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white hover:bg-white/30 transition-all duration-300 hover:scale-110">
                  <Github className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-black text-white mb-3 group-hover:text-cyan-300 transition-colors duration-300 font-mono uppercase tracking-wide">
            {project.title}
          </h3>
          
          <p className="text-slate-300 text-sm leading-relaxed mb-4 line-clamp-3 text-justify">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies.slice(0, 3).map((tech, index) => (
              <span 
                key={index}
                className="px-2 py-1 text-xs rounded-md bg-gradient-to-r from-cyan-500/10 to-purple-500/10 text-cyan-200 border border-cyan-400/20"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2 py-1 text-xs rounded-md bg-slate-700/50 text-slate-300">
                +{project.technologies.length - 3} more
              </span>
            )}
          </div>

          {/* Project Actions */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-slate-400">
              Project #{project.id.toString().padStart(2, '0')}
            </div>
            <div className="flex space-x-2">
              <button className="text-cyan-300 hover:text-cyan-200 transition-colors duration-300">
                <Play className="w-4 h-4" />
              </button>
              <button className="text-purple-300 hover:text-purple-200 transition-colors duration-300">
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Liquid Glass Border Effect */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-shimmer pointer-events-none"></div>
      </div>

      {/* Floating Glow Effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-400/20 blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500 -z-10 scale-105"></div>
    </div>
  );
};

export default ProjectCard;