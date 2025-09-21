from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime
import uuid

# Profile Models
class Profile(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    title: str
    tagline: str
    location: str
    phone: str
    email: str
    bio: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ProfileCreate(BaseModel):
    name: str
    title: str
    tagline: str
    location: str
    phone: str
    email: str
    bio: str

# Skills Models
class Skill(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    category: str
    items: List[str]
    icon: str
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

class SkillCreate(BaseModel):
    category: str
    items: List[str]
    icon: str
    order: Optional[int] = 0

# Experience Models
class Experience(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    company: str
    position: str
    duration: str
    location: str
    description: str
    achievements: List[str]
    technologies: List[str]
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ExperienceCreate(BaseModel):
    company: str
    position: str
    duration: str
    location: str
    description: str
    achievements: List[str]
    technologies: List[str]
    order: Optional[int] = 0

# Education Models
class Education(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    degree: str
    institution: str
    duration: str
    status: str
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

class EducationCreate(BaseModel):
    degree: str
    institution: str
    duration: str
    status: str
    order: Optional[int] = 0

# Project Models
class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    category: str
    description: str
    technologies: List[str]
    image: str
    status: str
    link: str
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ProjectCreate(BaseModel):
    title: str
    category: str
    description: str
    technologies: List[str]
    image: str
    status: str
    link: str
    order: Optional[int] = 0

# Certification Models
class Certification(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    issuer: str
    date: str
    status: str
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

class CertificationCreate(BaseModel):
    name: str
    issuer: str
    date: str
    status: str
    order: Optional[int] = 0

# Competency Models
class Competency(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    competency: str
    order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)

class CompetencyCreate(BaseModel):
    competency: str
    order: Optional[int] = 0

# Contact Models
class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    message: str
    is_read: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

class ContactResponse(BaseModel):
    success: bool
    message: str
    id: Optional[str] = None