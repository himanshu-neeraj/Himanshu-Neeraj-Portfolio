import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Seed data based on mock.js
async def seed_database():
    print("🌱 Starting database seeding...")
    
    # Clear existing data (optional - comment out if you want to keep existing data)
    # await db.profiles.delete_many({})
    # await db.skills.delete_many({})
    # await db.experiences.delete_many({})
    # await db.education.delete_many({})
    # await db.projects.delete_many({})
    # await db.certifications.delete_many({})
    # await db.competencies.delete_many({})
    
    # Seed Profile
    profile_data = {
        "id": "profile-1",
        "name": "Himanshu Neeraj",
        "title": "AI Visionary & Creative Technologist",
        "tagline": "Crafting the future through Artificial Intelligence",
        "location": "Ghaziabad, Uttar Pradesh, India",
        "phone": "+91 95405 17942",
        "email": "himanshuneeraj2917@gmail.com",
        "bio": "Adaptable and growth-focused professional with a strong background in data analytics, marketing, and audience understanding. Passionate about Artificial Intelligence and emerging technologies, I continuously explore new skills to stay ahead of trends. Recognized for being a quick learner, sincere and dedicated leader, and creative thinker."
    }
    
    existing_profile = await db.profiles.find_one()
    if not existing_profile:
        await db.profiles.insert_one(profile_data)
        print("✅ Profile seeded")
    
    # Seed Skills
    skills_data = [
        {
            "id": "skill-1",
            "category": "AI & Machine Learning",
            "items": ["Open Router.ai", "Yupp.ai", "Wispr Flow.ai", "Emily.ai", "Fireflies.ai", "Claude.ai", "Crystal.ai", "Phot.ai", "Supergrow.ai", "Perplexity.ai", "Happenstance.ai", "NotebookLM.ai", "Numerous.ai", "Suno.ai", "Flick.ai", "Humanic.ai", "Happyscribe.ai", "Lyzer.ai", "Vapi.ai", "Ollama.ai", "Emergent.ai", "ChatGPT", "Grok.ai", "MidJourney.ai", "Google Gemini", "Gronola.ai", "Jerry.ai"],
            "icon": "Brain",
            "order": 1
        },
        {
            "id": "skill-2",
            "category": "Data & Analytics",
            "items": ["Power BI", "SQL", "Python", "Computational Techniques", "Pattern Analysis"],
            "icon": "BarChart3",
            "order": 2
        },
        {
            "id": "skill-3",
            "category": "Creative & Design",
            "items": ["Adobe Premiere Pro", "Photoshop", "Firefly", "Wondershare Filmora", "Canva", "Video Editing", "Cinematography"],
            "icon": "Palette",
            "order": 3
        },
        {
            "id": "skill-4",
            "category": "Technical Tools",
            "items": ["Microsoft Office 365", "Programming Languages", "Productivity & Collaboration", "Workflow Automation"],
            "icon": "Code2",
            "order": 4
        }
    ]
    
    existing_skills = await db.skills.count_documents({})
    if existing_skills == 0:
        await db.skills.insert_many(skills_data)
        print("✅ Skills seeded")
    
    # Seed Experience
    experience_data = [{
        "id": "exp-1",
        "company": "The Study Anchor",
        "position": "Video Editing Intern",
        "duration": "June 2025 - Present",
        "location": "Remote",
        "description": "Leading video production and AI integration initiatives",
        "achievements": [
            "Edited videos using Adobe Premiere Pro & Filmora with color grading and motion graphics",
            "Managed cinematography operations including framing, lighting, and shot composition",
            "Integrated AI tools for scriptwriting, auto-editing, and creative content generation",
            "Set up professional studio with 3-point lighting and soundproofing",
            "Conducted competitor analysis and developed trend-driven content strategies"
        ],
        "technologies": ["Adobe Premiere Pro", "Filmora", "Emergent", "Open Router", "Claude", "ChatGPT"],
        "order": 1
    }]
    
    existing_experience = await db.experiences.count_documents({})
    if existing_experience == 0:
        await db.experiences.insert_many(experience_data)
        print("✅ Experience seeded")
    
    # Seed Education
    education_data = [
        {
            "id": "edu-1",
            "degree": "Bachelor of Science in Artificial Intelligence",
            "institution": "Asian Academy of Film and Television, Noida",
            "duration": "2025 – 2028 (Pursuing)",
            "status": "Current",
            "order": 1
        },
        {
            "id": "edu-2",
            "degree": "Senior Secondary - Science (PCB)",
            "institution": "Parevartan School, Ghaziabad",
            "duration": "Completed in 2024",
            "status": "Completed",
            "order": 2
        }
    ]
    
    existing_education = await db.education.count_documents({})
    if existing_education == 0:
        await db.education.insert_many(education_data)
        print("✅ Education seeded")
    
    # Seed Projects
    projects_data = [
        {
            "id": "proj-1",
            "title": "AI-Powered Video Analytics Dashboard",
            "category": "Data Analytics",
            "description": "Developed a comprehensive dashboard using Power BI to analyze video engagement patterns and viewer behavior across multiple platforms.",
            "technologies": ["Power BI", "Python", "SQL", "AI Analytics"],
            "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
            "status": "Completed",
            "link": "#",
            "order": 1
        },
        {
            "id": "proj-2",
            "title": "Generative AI Content Studio",
            "category": "Creative AI",
            "description": "Built an integrated workflow combining MidJourney, Runway, and ChatGPT for automated content creation and video production.",
            "technologies": ["MidJourney", "Runway", "ChatGPT", "Adobe Creative Suite"],
            "image": "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
            "status": "In Progress",
            "link": "#",
            "order": 2
        },
        {
            "id": "proj-3",
            "title": "Neural Network Visualization Tool",
            "category": "AI Development",
            "description": "Interactive web application for visualizing neural network architectures and training processes in real-time.",
            "technologies": ["Python", "TensorFlow", "D3.js", "React"],
            "image": "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&h=300&fit=crop",
            "status": "Completed",
            "link": "#",
            "order": 3
        },
        {
            "id": "proj-4",
            "title": "Smart Editing Assistant",
            "category": "Video Technology",
            "description": "AI-powered video editing tool that automates cuts, transitions, and effects based on content analysis and user preferences.",
            "technologies": ["Adobe Premiere Pro", "Python", "Computer Vision", "Machine Learning"],
            "image": "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=500&h=300&fit=crop",
            "status": "Prototype",
            "link": "#",
            "order": 4
        },
        {
            "id": "proj-5",
            "title": "Competitor Intelligence Platform",
            "category": "Market Analytics",
            "description": "Automated system for tracking and analyzing competitor content strategies across social media platforms using AI sentiment analysis.",
            "technologies": ["Python", "NLP", "Data Mining", "Visualization"],
            "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop",
            "status": "Completed",
            "link": "#",
            "order": 5
        },
        {
            "id": "proj-6",
            "title": "Holographic UI Prototypes",
            "category": "Future Interfaces",
            "description": "Experimental interface designs exploring holographic and gesture-based interactions for next-generation applications.",
            "technologies": ["React", "WebGL", "Three.js", "Motion Design"],
            "image": "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=300&fit=crop",
            "status": "Research",
            "link": "#",
            "order": 6
        }
    ]
    
    existing_projects = await db.projects.count_documents({})
    if existing_projects == 0:
        await db.projects.insert_many(projects_data)
        print("✅ Projects seeded")
    
    # Seed Certifications
    certifications_data = [
        {
            "id": "cert-1",
            "name": "Creative Skills Academy for Marketers",
            "issuer": "General Assembly (GA) | Adobe Certified Professional",
            "date": "July 2025 – Present",
            "status": "In Progress",
            "order": 1
        },
        {
            "id": "cert-2",
            "name": "Google AI Essentials",
            "issuer": "Google | Issued by Coursera",
            "date": "July 2025 – August 2025",
            "status": "Completed",
            "order": 2
        },
        {
            "id": "cert-3",
            "name": "Applications of AI",
            "issuer": "Great Learning",
            "date": "June 2025 – July 2025",
            "status": "Completed",
            "order": 3
        }
    ]
    
    existing_certifications = await db.certifications.count_documents({})
    if existing_certifications == 0:
        await db.certifications.insert_many(certifications_data)
        print("✅ Certifications seeded")
    
    # Seed Core Competencies
    competencies_data = [
        {"id": "comp-1", "competency": "Quick adaptability to new technologies and tools", "order": 1},
        {"id": "comp-2", "competency": "Staying updated with emerging digital trends & innovations", "order": 2},
        {"id": "comp-3", "competency": "Strong analytical & problem-solving skills with data-driven decision-making", "order": 3},
        {"id": "comp-4", "competency": "Content creation & digital storytelling expertise", "order": 4},
        {"id": "comp-5", "competency": "Process optimization & workflow automation using AI", "order": 5},
        {"id": "comp-6", "competency": "Cross-functional collaboration & project execution", "order": 6},
        {"id": "comp-7", "competency": "Strategic research & competitor benchmarking for business growth", "order": 7}
    ]
    
    existing_competencies = await db.competencies.count_documents({})
    if existing_competencies == 0:
        await db.competencies.insert_many(competencies_data)
        print("✅ Competencies seeded")
    
    print("🎉 Database seeding completed successfully!")
    
    # Print summary
    profile_count = await db.profiles.count_documents({})
    skills_count = await db.skills.count_documents({})
    experience_count = await db.experiences.count_documents({})
    education_count = await db.education.count_documents({})
    projects_count = await db.projects.count_documents({})
    certifications_count = await db.certifications.count_documents({})
    competencies_count = await db.competencies.count_documents({})
    
    print(f"""
📊 Database Summary:
   - Profiles: {profile_count}
   - Skills: {skills_count}
   - Experience: {experience_count}
   - Education: {education_count}
   - Projects: {projects_count}
   - Certifications: {certifications_count}
   - Competencies: {competencies_count}
    """)

if __name__ == "__main__":
    asyncio.run(seed_database())