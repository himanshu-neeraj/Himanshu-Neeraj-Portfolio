from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from models import (
    Profile, ProfileCreate, Skill, SkillCreate, Experience, ExperienceCreate,
    Education, EducationCreate, Project, ProjectCreate, Certification, CertificationCreate,
    Competency, CompetencyCreate, Contact, ContactCreate, ContactResponse
)
from typing import List
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Profile Endpoints
@api_router.get("/profile", response_model=Profile)
async def get_profile():
    try:
        profile = await db.profiles.find_one()
        if not profile:
            raise HTTPException(status_code=404, detail="Profile not found")
        return Profile(**profile)
    except Exception as e:
        logger.error(f"Error fetching profile: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.post("/profile", response_model=Profile)
async def create_profile(profile_data: ProfileCreate):
    try:
        profile = Profile(**profile_data.dict())
        await db.profiles.insert_one(profile.dict())
        return profile
    except Exception as e:
        logger.error(f"Error creating profile: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Skills Endpoints
@api_router.get("/skills", response_model=List[Skill])
async def get_skills():
    try:
        skills = await db.skills.find().sort("order", 1).to_list(1000)
        return [Skill(**skill) for skill in skills]
    except Exception as e:
        logger.error(f"Error fetching skills: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.post("/skills", response_model=Skill)
async def create_skill(skill_data: SkillCreate):
    try:
        skill = Skill(**skill_data.dict())
        await db.skills.insert_one(skill.dict())
        return skill
    except Exception as e:
        logger.error(f"Error creating skill: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Experience Endpoints
@api_router.get("/experience", response_model=List[Experience])
async def get_experience():
    try:
        experiences = await db.experiences.find().sort("order", 1).to_list(1000)
        return [Experience(**exp) for exp in experiences]
    except Exception as e:
        logger.error(f"Error fetching experience: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.post("/experience", response_model=Experience)
async def create_experience(experience_data: ExperienceCreate):
    try:
        experience = Experience(**experience_data.dict())
        await db.experiences.insert_one(experience.dict())
        return experience
    except Exception as e:
        logger.error(f"Error creating experience: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Education Endpoints
@api_router.get("/education", response_model=List[Education])
async def get_education():
    try:
        education = await db.education.find().sort("order", 1).to_list(1000)
        return [Education(**edu) for edu in education]
    except Exception as e:
        logger.error(f"Error fetching education: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.post("/education", response_model=Education)
async def create_education(education_data: EducationCreate):
    try:
        education = Education(**education_data.dict())
        await db.education.insert_one(education.dict())
        return education
    except Exception as e:
        logger.error(f"Error creating education: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Projects Endpoints
@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    try:
        projects = await db.projects.find().sort("order", 1).to_list(1000)
        return [Project(**project) for project in projects]
    except Exception as e:
        logger.error(f"Error fetching projects: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.post("/projects", response_model=Project)
async def create_project(project_data: ProjectCreate):
    try:
        project = Project(**project_data.dict())
        await db.projects.insert_one(project.dict())
        return project
    except Exception as e:
        logger.error(f"Error creating project: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Certifications Endpoints
@api_router.get("/certifications", response_model=List[Certification])
async def get_certifications():
    try:
        certifications = await db.certifications.find().sort("order", 1).to_list(1000)
        return [Certification(**cert) for cert in certifications]
    except Exception as e:
        logger.error(f"Error fetching certifications: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.post("/certifications", response_model=Certification)
async def create_certification(certification_data: CertificationCreate):
    try:
        certification = Certification(**certification_data.dict())
        await db.certifications.insert_one(certification.dict())
        return certification
    except Exception as e:
        logger.error(f"Error creating certification: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Competencies Endpoints
@api_router.get("/competencies", response_model=List[str])
async def get_competencies():
    try:
        competencies = await db.competencies.find().sort("order", 1).to_list(1000)
        return [comp["competency"] for comp in competencies]
    except Exception as e:
        logger.error(f"Error fetching competencies: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@api_router.post("/competencies", response_model=Competency)
async def create_competency(competency_data: CompetencyCreate):
    try:
        competency = Competency(**competency_data.dict())
        await db.competencies.insert_one(competency.dict())
        return competency
    except Exception as e:
        logger.error(f"Error creating competency: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Contact Endpoints
@api_router.post("/contact", response_model=ContactResponse)
async def create_contact(contact_data: ContactCreate):
    try:
        contact = Contact(**contact_data.dict())
        result = await db.contacts.insert_one(contact.dict())
        
        # Log the contact for admin notification
        logger.info(f"New contact from {contact.name} ({contact.email}): {contact.message[:100]}...")
        
        return ContactResponse(
            success=True,
            message="Thank you for your message! I'll get back to you soon.",
            id=contact.id
        )
    except Exception as e:
        logger.error(f"Error creating contact: {e}")
        return ContactResponse(
            success=False,
            message="Sorry, there was an error sending your message. Please try again later."
        )

@api_router.get("/contacts", response_model=List[Contact])
async def get_contacts():
    try:
        contacts = await db.contacts.find().sort("created_at", -1).to_list(1000)
        return [Contact(**contact) for contact in contacts]
    except Exception as e:
        logger.error(f"Error fetching contacts: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
