import React, { useState, useEffect } from "react";
import { Brain, Mail, Phone, MapPin, ExternalLink, Github, Linkedin, Download, Sparkles, Send, User, MessageSquare } from "lucide-react";
import HeroSection from "../components/HeroSection";
import ProjectCard from "../components/ProjectCard";
import SkillCard from "../components/SkillCard";
import ExperienceCard from "../components/ExperienceCard";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Portfolio = () => {
  const [loading, setLoading] = useState(true);
  const [visibleSections, setVisibleSections] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('');

  // State for API data
  const [personalInfo, setPersonalInfo] = useState(null);
  const [skills, setSkills] = useState([]);
  const [experience, setExperience] = useState([]);
  const [education, setEducation] = useState([]);
  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [coreCompetencies, setCoreCompetencies] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    try {
      const response = await axios.post(`${API}/contact`, formData);
      
      if (response.data.success) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setFormStatus('error');
    }
    
    setTimeout(() => {
      setFormStatus('');
    }, 3000);
  };

  // Fetch data from APIs
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          profileRes,
          skillsRes,
          experienceRes,
          educationRes,
          projectsRes,
          certificationsRes,
          competenciesRes
        ] = await Promise.all([
          axios.get(`${API}/profile`),
          axios.get(`${API}/skills`),
          axios.get(`${API}/experience`),
          axios.get(`${API}/education`),
          axios.get(`${API}/projects`),
          axios.get(`${API}/certifications`),
          axios.get(`${API}/competencies`)
        ]);

        setPersonalInfo(profileRes.data);
        setSkills(skillsRes.data);
        setExperience(experienceRes.data);
        setEducation(educationRes.data);
        setProjects(projectsRes.data);
        setCertifications(certificationsRes.data);
        setCoreCompetencies(competenciesRes.data);
        
        setDataLoading(false);
      } catch (error) {
        console.error('Failed to fetch data:', error);
        setDataLoading(false);
        // You could add fallback to mock data here if needed
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    // Simulate loading for the holographic effect
    setTimeout(() => {
      setLoading(false);
    }, 3000);

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all sections after loading
    setTimeout(() => {
      document.querySelectorAll("section[id]").forEach((section) => {
        observer.observe(section);
      });
    }, 3500);

    return () => observer.disconnect();
  }, []);

  // Show loading screen while data is being fetched
  if (loading || dataLoading || !personalInfo) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-black via-slate-950 to-purple-900 flex items-center justify-center overflow-hidden">
        {/* Starry Background for Loading */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 bg-white rounded-full animate-pulse opacity-${[30, 50, 70][Math.floor(Math.random() * 3)]}`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>
        
        <div className="relative">
          {/* Holographic Loading Animation */}
          <div className="absolute inset-0 animate-pulse">
            <div className="w-64 h-64 rounded-full border border-cyan-400/30 animate-spin"></div>
            <div className="absolute top-8 left-8 w-48 h-48 rounded-full border border-purple-400/20 animate-spin [animation-direction:reverse]"></div>
            <div className="absolute top-16 left-16 w-32 h-32 rounded-full border border-blue-400/40 animate-spin"></div>
          </div>
          
          {/* Materializing Text */}
          <div className="text-center z-10 relative">
            <div className="text-4xl font-black text-cyan-300 mb-4 animate-pulse font-mono uppercase tracking-wider">
              <span className="inline-block opacity-0 animate-[fadeInUp_0.8s_0.5s_ease-out_forwards]">INITIALIZING</span>
              <span className="inline-block opacity-0 animate-[fadeInUp_0.8s_0.8s_ease-out_forwards] ml-2">AI</span>
              <span className="inline-block opacity-0 animate-[fadeInUp_0.8s_1.1s_ease-out_forwards] ml-2">PORTFOLIO</span>
            </div>
            <div className="flex justify-center space-x-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 bg-cyan-400 rounded-full animate-bounce`}
                  style={{ animationDelay: `${i * 0.2}s` }}
                ></div>
              ))}
            </div>
          </div>

          {/* Floating Code Particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`absolute text-xs text-cyan-300/30 font-mono animate-float-${i % 3}`}
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                }}
              >
                {['AI', '{ }', '0x', '[]', 'ML', '!=', '=>'][Math.floor(Math.random() * 7)]}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-slate-950 to-purple-900 text-white overflow-x-hidden relative">
      {/* Starry Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Twinkling Stars */}
        {[...Array(100)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-1 h-1 bg-white rounded-full animate-pulse opacity-${[30, 50, 70, 90][Math.floor(Math.random() * 4)]}`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
        
        {/* Nebula Effect */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-purple-900/40 via-blue-900/20 to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 right-1/4 h-1/3 bg-gradient-to-t from-cyan-800/30 via-purple-800/20 to-transparent blur-2xl"></div>
      </div>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-black/20 border-b border-cyan-400/20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-black text-cyan-300 font-mono uppercase tracking-wider">
              {personalInfo.name}
            </div>
            <div className="hidden md:flex space-x-8 text-sm font-mono uppercase tracking-wide">
              {['About', 'Skills', 'Experience', 'Education', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-slate-300 hover:text-cyan-300 transition-all duration-300 hover:translate-y-[-2px] font-bold"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <HeroSection personalInfo={personalInfo} />

      {/* About Section */}
      <section id="about" className={`py-12 px-6 transition-all duration-1000 relative z-10 ${visibleSections.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 font-mono uppercase tracking-wider">
            ABOUT ME
          </h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-slate-300 leading-relaxed text-justify">
                {personalInfo.bio}
              </p>
              <div className="grid grid-cols-2 gap-4 mt-8">
                {coreCompetencies.slice(0, 4).map((competency, index) => (
                  <div key={index} className="p-4 rounded-lg backdrop-blur-sm bg-gradient-to-br from-cyan-400/10 to-purple-400/10 border border-cyan-400/20">
                    <p className="text-sm text-cyan-200 text-center">{competency}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="w-80 h-64 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-purple-400/20 backdrop-blur-sm border border-cyan-400/30 p-6 flex items-center justify-center mx-auto">
                <div className="text-center">
                  <Brain className="w-16 h-16 text-cyan-300 mx-auto mb-3 animate-pulse" />
                  <h3 className="text-xl font-black text-cyan-300 mb-2 font-mono uppercase">AI ENTHUSIAST</h3>
                  <p className="text-slate-400 text-center text-sm">Exploring the boundaries of artificial intelligence</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-12 px-6 transition-all duration-1000 relative z-10 ${visibleSections.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300 font-mono uppercase tracking-wider">
            SKILLS & EXPERTISE
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <SkillCard key={index} skill={skill} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className={`py-12 px-6 transition-all duration-1000 relative z-10 ${visibleSections.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 font-mono uppercase tracking-wider">
            EXPERIENCE
          </h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <ExperienceCard key={index} experience={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className={`py-12 px-6 transition-all duration-1000 relative z-10 ${visibleSections.education ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300 font-mono uppercase tracking-wider">
            EDUCATION
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <div key={index} className="p-6 rounded-xl backdrop-blur-sm bg-gradient-to-br from-purple-400/10 to-cyan-400/10 border border-purple-400/20">
                <h4 className="text-xl font-black text-purple-300 mb-2 font-mono uppercase text-center">{edu.degree}</h4>
                <p className="text-slate-300 mb-1 text-center">{edu.institution}</p>
                <p className="text-sm text-slate-400 text-center">{edu.duration}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-12 px-6 transition-all duration-1000 relative z-10 ${visibleSections.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300 font-mono uppercase tracking-wider">
            FEATURED PROJECTS
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-12 px-6 transition-all duration-1000 relative z-10 ${visibleSections.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-12 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 font-mono uppercase tracking-wider">
            LET'S CONNECT
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <a href={`mailto:${personalInfo.email}`} className="group p-6 rounded-xl backdrop-blur-sm bg-gradient-to-br from-cyan-400/10 to-purple-400/10 border border-cyan-400/20 hover:border-cyan-400/40 transition-all duration-300 hover:translate-y-[-4px]">
              <Mail className="w-8 h-8 text-cyan-300 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-cyan-200 text-sm break-words">{personalInfo.email}</p>
            </a>
            <a href={`tel:${personalInfo.phone}`} className="group p-6 rounded-xl backdrop-blur-sm bg-gradient-to-br from-purple-400/10 to-cyan-400/10 border border-purple-400/20 hover:border-purple-400/40 transition-all duration-300 hover:translate-y-[-4px]">
              <Phone className="w-8 h-8 text-purple-300 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-purple-200">{personalInfo.phone}</p>
            </a>
            <a href="https://www.linkedin.com/in/himanshuneeraj" target="_blank" rel="noopener noreferrer" className="group p-6 rounded-xl backdrop-blur-sm bg-gradient-to-br from-blue-400/10 to-cyan-400/10 border border-blue-400/20 hover:border-blue-400/40 transition-all duration-300 hover:translate-y-[-4px]">
              <Linkedin className="w-8 h-8 text-blue-300 mx-auto mb-4 group-hover:scale-110 transition-transform" />
              <p className="text-blue-200">LinkedIn</p>
            </a>
            <a href="https://www.youtube.com/@TheHimsShow" target="_blank" rel="noopener noreferrer" className="group p-6 rounded-xl backdrop-blur-sm bg-gradient-to-br from-red-400/10 to-pink-400/10 border border-red-400/20 hover:border-red-400/40 transition-all duration-300 hover:translate-y-[-4px]">
              <svg className="w-8 h-8 text-red-300 mx-auto mb-4 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.498 6.186a2.999 2.999 0 0 0-2.109-2.109C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.389.532A2.999 2.999 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a2.999 2.999 0 0 0 2.109 2.109C4.495 20.455 12 20.455 12 20.455s7.505 0 9.389-.532a2.999 2.999 0 0 0 2.109-2.109C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.546 15.569V8.431l6.272 3.569-6.272 3.569z"/>
              </svg>
              <p className="text-red-200">YouTube</p>
            </a>
          </div>
          <div className="p-6 rounded-xl backdrop-blur-sm bg-gradient-to-br from-cyan-400/10 to-purple-400/10 border border-cyan-400/20">
            <MapPin className="w-8 h-8 text-cyan-300 mx-auto mb-4" />
            <p className="text-cyan-200">{personalInfo.location}</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto mt-16">
          <h3 className="text-2xl font-black text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-purple-300 font-mono uppercase tracking-wider">
            GET IN TOUCH
          </h3>
          <form onSubmit={handleFormSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-black text-slate-300 mb-2 font-mono uppercase tracking-wide">
                  NAME
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-cyan-400" />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-xl backdrop-blur-sm bg-gradient-to-br from-cyan-400/10 to-purple-400/10 border border-cyan-400/20 focus:border-cyan-400/40 text-black placeholder-slate-500 outline-none transition-all duration-300"
                    placeholder="Your full name"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-black text-slate-300 mb-2 font-mono uppercase tracking-wide">
                  EMAIL
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-purple-400" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-xl backdrop-blur-sm bg-gradient-to-br from-purple-400/10 to-cyan-400/10 border border-purple-400/20 focus:border-purple-400/40 text-black placeholder-slate-500 outline-none transition-all duration-300"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-black text-slate-300 mb-2 font-mono uppercase tracking-wide">
                MESSAGE
              </label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-4 w-5 h-5 text-cyan-400" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  required
                  rows="5"
                  className="w-full pl-12 pr-4 py-3 rounded-xl backdrop-blur-sm bg-gradient-to-br from-cyan-400/10 to-purple-400/10 border border-cyan-400/20 focus:border-cyan-400/40 text-black placeholder-slate-500 outline-none transition-all duration-300 resize-none"
                  placeholder="Tell me about your project or just say hello..."
                />
              </div>
            </div>
            <div className="text-center">
              <button
                type="submit"
                disabled={formStatus === 'sending'}
                className={`group inline-flex items-center space-x-3 px-8 py-4 rounded-2xl backdrop-blur-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 hover:border-cyan-400/50 text-cyan-100 font-black transition-all duration-500 hover:translate-y-[-4px] hover:shadow-2xl font-mono uppercase tracking-wide ${
                  formStatus === 'sending' ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {formStatus === 'sending' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                    <span>SENDING...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </button>
              
              {formStatus === 'success' && (
                <p className="text-emerald-400 mt-4 font-mono uppercase tracking-wide">
                  ✨ MESSAGE SENT SUCCESSFULLY!
                </p>
              )}
              
              {formStatus === 'error' && (
                <p className="text-red-400 mt-4 font-mono uppercase tracking-wide">
                  ❌ ERROR SENDING MESSAGE. PLEASE TRY AGAIN.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-cyan-400/20 backdrop-blur-sm relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-slate-400 mb-4 font-mono uppercase tracking-wide">
            © 2025 {personalInfo.name}. CRAFTED WITH AI AND CREATIVITY.
          </p>
          <div className="flex justify-center space-x-6">
            <Sparkles className="w-5 h-5 text-cyan-300" />
            <span className="text-slate-400 text-sm font-mono uppercase tracking-wide">POWERED BY INNOVATION</span>
            <Sparkles className="w-5 h-5 text-purple-300" />
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;