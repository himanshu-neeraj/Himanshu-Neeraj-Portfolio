# API Contracts & Backend Integration Protocol

## Overview
This document defines the API contracts and integration plan for Himanshu's AI Portfolio website. The frontend currently uses mock data from `mock.js` which will be replaced with real backend APIs.

## Mock Data Analysis

### Current Mock Data in `/frontend/src/mock.js`:
1. **personalInfo** - Static personal information
2. **skills** - 4 categories with AI tools, data analytics, creative tools, technical tools
3. **experience** - Work experience at The Study Anchor
4. **education** - Educational background (2 entries)
5. **projects** - 6 AI/tech projects with different statuses
6. **certifications** - 3 professional certifications
7. **coreCompetencies** - 7 key competencies

## Backend API Endpoints to Implement

### 1. Personal Information API
```
GET /api/profile
Response: {
  "name": string,
  "title": string, 
  "tagline": string,
  "location": string,
  "phone": string,
  "email": string,
  "bio": string
}
```

### 2. Skills API
```
GET /api/skills
Response: [
  {
    "category": string,
    "items": string[],
    "icon": string
  }
]
```

### 3. Experience API
```
GET /api/experience
Response: [
  {
    "id": number,
    "company": string,
    "position": string,
    "duration": string,
    "location": string,
    "description": string,
    "achievements": string[],
    "technologies": string[]
  }
]
```

### 4. Education API
```
GET /api/education  
Response: [
  {
    "degree": string,
    "institution": string,
    "duration": string,
    "status": string
  }
]
```

### 5. Projects API
```
GET /api/projects
Response: [
  {
    "id": number,
    "title": string,
    "category": string,
    "description": string,
    "technologies": string[],
    "image": string,
    "status": string,
    "link": string
  }
]
```

### 6. Certifications API
```
GET /api/certifications
Response: [
  {
    "name": string,
    "issuer": string,
    "date": string,
    "status": string
  }
]
```

### 7. Core Competencies API
```
GET /api/competencies
Response: string[]
```

### 8. Contact Form API (NEW)
```
POST /api/contact
Request: {
  "name": string,
  "email": string,
  "message": string
}
Response: {
  "success": boolean,
  "message": string,
  "id": string (optional)
}
```

## MongoDB Collections Design

### 1. `profiles` Collection
```javascript
{
  _id: ObjectId,
  name: String,
  title: String,
  tagline: String,
  location: String,
  phone: String,
  email: String,
  bio: String,
  createdAt: Date,
  updatedAt: Date
}
```

### 2. `skills` Collection
```javascript
{
  _id: ObjectId,
  category: String,
  items: [String],
  icon: String,
  order: Number,
  createdAt: Date
}
```

### 3. `experiences` Collection
```javascript
{
  _id: ObjectId,
  company: String,
  position: String,
  duration: String,
  location: String,
  description: String,
  achievements: [String],
  technologies: [String],
  order: Number,
  createdAt: Date
}
```

### 4. `education` Collection
```javascript
{
  _id: ObjectId,
  degree: String,
  institution: String,
  duration: String,
  status: String,
  order: Number,
  createdAt: Date
}
```

### 5. `projects` Collection
```javascript
{
  _id: ObjectId,
  title: String,
  category: String,
  description: String,
  technologies: [String],
  image: String,
  status: String,
  link: String,
  order: Number,
  createdAt: Date
}
```

### 6. `certifications` Collection
```javascript
{
  _id: ObjectId,
  name: String,
  issuer: String,
  date: String,
  status: String,
  order: Number,
  createdAt: Date
}
```

### 7. `competencies` Collection
```javascript
{
  _id: ObjectId,
  competency: String,
  order: Number,
  createdAt: Date
}
```

### 8. `contacts` Collection (NEW)
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  message: String,
  isRead: Boolean,
  createdAt: Date
}
```

## Frontend Integration Plan

### Files to Update:
1. **`/frontend/src/pages/Portfolio.js`**
   - Replace mock data imports with API calls
   - Add loading states for API calls
   - Add error handling for failed requests
   - Update contact form to submit to backend

2. **Components to Update:**
   - All components will receive real data via props instead of mock data
   - No major component structure changes needed

### API Integration Pattern:
```javascript
// Replace mock imports
// import { personalInfo, skills, experience... } from "../mock";

// Add API calls
useEffect(() => {
  const fetchData = async () => {
    try {
      const [profileRes, skillsRes, experienceRes, ...] = await Promise.all([
        axios.get(`${API}/profile`),
        axios.get(`${API}/skills`),
        axios.get(`${API}/experience`),
        // ... other API calls
      ]);
      
      setPersonalInfo(profileRes.data);
      setSkills(skillsRes.data);
      setExperience(experienceRes.data);
      // ... set other data
      
    } catch (error) {
      console.error('Failed to fetch data:', error);
      // Fallback to mock data or show error
    }
  };
  
  fetchData();
}, []);
```

### Contact Form Integration:
```javascript
const handleFormSubmit = async (e) => {
  e.preventDefault();
  setFormStatus('sending');
  
  try {
    const response = await axios.post(`${API}/contact`, formData);
    
    if (response.data.success) {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }
  } catch (error) {
    setFormStatus('error');
    console.error('Contact form error:', error);
  }
  
  setTimeout(() => setFormStatus(''), 3000);
};
```

## Implementation Strategy

### Phase 1: Backend Setup
1. Create MongoDB models for all collections
2. Implement basic CRUD operations
3. Seed database with current mock data
4. Create API endpoints with proper error handling

### Phase 2: API Development
1. Implement all GET endpoints for data retrieval
2. Implement POST endpoint for contact form
3. Add input validation and sanitization
4. Add proper HTTP status codes and error messages

### Phase 3: Frontend Integration
1. Replace mock data with API calls
2. Add loading states and error handling
3. Test all functionality thoroughly
4. Ensure responsive behavior is maintained

### Phase 4: Testing & Optimization
1. Test all API endpoints
2. Test frontend integration
3. Performance optimization
4. Error handling verification

## Notes
- Keep existing frontend structure intact
- Maintain all animations and styling
- Ensure backward compatibility during development
- Add proper logging for debugging
- Consider adding caching for better performance