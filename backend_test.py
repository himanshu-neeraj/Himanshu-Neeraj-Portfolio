#!/usr/bin/env python3
"""
Backend API Testing Script for Himanshu AI Portfolio
Tests all API endpoints with proper validation
"""

import requests
import json
import sys
from typing import Dict, Any, List
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv('/app/frontend/.env')

# Get the backend URL from environment
BACKEND_URL = os.getenv('REACT_APP_BACKEND_URL', 'https://ai-portfolio-54.preview.emergentagent.com')
BASE_URL = f"{BACKEND_URL}/api"

class APITester:
    def __init__(self):
        self.results = []
        self.failed_tests = []
        self.passed_tests = []
        
    def log_result(self, test_name: str, success: bool, message: str, details: Dict = None):
        """Log test result"""
        result = {
            'test': test_name,
            'success': success,
            'message': message,
            'details': details or {}
        }
        self.results.append(result)
        
        if success:
            self.passed_tests.append(test_name)
            print(f"✅ {test_name}: {message}")
        else:
            self.failed_tests.append(test_name)
            print(f"❌ {test_name}: {message}")
            if details:
                print(f"   Details: {details}")
    
    def test_get_profile(self):
        """Test GET /api/profile endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/profile", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                # Validate required fields
                required_fields = ['id', 'name', 'title', 'tagline', 'location', 'phone', 'email', 'bio']
                missing_fields = [field for field in required_fields if field not in data]
                
                if missing_fields:
                    self.log_result("GET /api/profile", False, 
                                  f"Missing required fields: {missing_fields}", 
                                  {'response': data})
                else:
                    # Check if it's Himanshu's profile
                    if 'himanshu' in data.get('name', '').lower():
                        self.log_result("GET /api/profile", True, 
                                      f"Profile retrieved successfully for {data['name']}")
                    else:
                        self.log_result("GET /api/profile", True, 
                                      f"Profile retrieved but name doesn't contain 'Himanshu': {data.get('name')}")
            else:
                self.log_result("GET /api/profile", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("GET /api/profile", False, f"Request failed: {str(e)}")
    
    def test_get_skills(self):
        """Test GET /api/skills endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/skills", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    if len(data) >= 4:
                        # Validate skill structure
                        valid_skills = True
                        for skill in data:
                            required_fields = ['id', 'category', 'items', 'icon']
                            if not all(field in skill for field in required_fields):
                                valid_skills = False
                                break
                        
                        if valid_skills:
                            categories = [skill['category'] for skill in data]
                            self.log_result("GET /api/skills", True, 
                                          f"Retrieved {len(data)} skill categories: {categories}")
                        else:
                            self.log_result("GET /api/skills", False, 
                                          "Skills missing required fields", {'response': data})
                    else:
                        self.log_result("GET /api/skills", False, 
                                      f"Expected at least 4 skill categories, got {len(data)}")
                else:
                    self.log_result("GET /api/skills", False, 
                                  "Response is not a list", {'response': data})
            else:
                self.log_result("GET /api/skills", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("GET /api/skills", False, f"Request failed: {str(e)}")
    
    def test_get_experience(self):
        """Test GET /api/experience endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/experience", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    if len(data) >= 1:
                        # Check for The Study Anchor experience
                        study_anchor_found = any('study anchor' in exp.get('company', '').lower() 
                                               for exp in data)
                        
                        # Validate experience structure
                        valid_exp = True
                        for exp in data:
                            required_fields = ['id', 'company', 'position', 'duration', 'description']
                            if not all(field in exp for field in required_fields):
                                valid_exp = False
                                break
                        
                        if valid_exp:
                            companies = [exp['company'] for exp in data]
                            message = f"Retrieved {len(data)} experience entries: {companies}"
                            if study_anchor_found:
                                message += " (The Study Anchor found)"
                            self.log_result("GET /api/experience", True, message)
                        else:
                            self.log_result("GET /api/experience", False, 
                                          "Experience entries missing required fields", {'response': data})
                    else:
                        self.log_result("GET /api/experience", False, 
                                      f"Expected at least 1 experience entry, got {len(data)}")
                else:
                    self.log_result("GET /api/experience", False, 
                                  "Response is not a list", {'response': data})
            else:
                self.log_result("GET /api/experience", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("GET /api/experience", False, f"Request failed: {str(e)}")
    
    def test_get_education(self):
        """Test GET /api/education endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/education", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    if len(data) >= 2:
                        # Validate education structure
                        valid_edu = True
                        for edu in data:
                            required_fields = ['id', 'degree', 'institution', 'duration', 'status']
                            if not all(field in edu for field in required_fields):
                                valid_edu = False
                                break
                        
                        if valid_edu:
                            degrees = [edu['degree'] for edu in data]
                            self.log_result("GET /api/education", True, 
                                          f"Retrieved {len(data)} education entries: {degrees}")
                        else:
                            self.log_result("GET /api/education", False, 
                                          "Education entries missing required fields", {'response': data})
                    else:
                        self.log_result("GET /api/education", False, 
                                      f"Expected at least 2 education entries, got {len(data)}")
                else:
                    self.log_result("GET /api/education", False, 
                                  "Response is not a list", {'response': data})
            else:
                self.log_result("GET /api/education", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("GET /api/education", False, f"Request failed: {str(e)}")
    
    def test_get_projects(self):
        """Test GET /api/projects endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/projects", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    if len(data) >= 6:
                        # Validate project structure
                        valid_projects = True
                        ai_projects = 0
                        for project in data:
                            required_fields = ['id', 'title', 'category', 'description', 'technologies']
                            if not all(field in project for field in required_fields):
                                valid_projects = False
                                break
                            
                            # Check if it's an AI project
                            if any(keyword in project.get('title', '').lower() + 
                                  project.get('description', '').lower() + 
                                  project.get('category', '').lower()
                                  for keyword in ['ai', 'artificial intelligence', 'machine learning', 'ml', 'nlp', 'deep learning']):
                                ai_projects += 1
                        
                        if valid_projects:
                            titles = [project['title'] for project in data]
                            message = f"Retrieved {len(data)} projects ({ai_projects} AI-related): {titles}"
                            self.log_result("GET /api/projects", True, message)
                        else:
                            self.log_result("GET /api/projects", False, 
                                          "Projects missing required fields", {'response': data})
                    else:
                        self.log_result("GET /api/projects", False, 
                                      f"Expected at least 6 projects, got {len(data)}")
                else:
                    self.log_result("GET /api/projects", False, 
                                  "Response is not a list", {'response': data})
            else:
                self.log_result("GET /api/projects", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("GET /api/projects", False, f"Request failed: {str(e)}")
    
    def test_get_certifications(self):
        """Test GET /api/certifications endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/certifications", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    if len(data) >= 3:
                        # Validate certification structure
                        valid_certs = True
                        for cert in data:
                            required_fields = ['id', 'name', 'issuer', 'date', 'status']
                            if not all(field in cert for field in required_fields):
                                valid_certs = False
                                break
                        
                        if valid_certs:
                            names = [cert['name'] for cert in data]
                            self.log_result("GET /api/certifications", True, 
                                          f"Retrieved {len(data)} certifications: {names}")
                        else:
                            self.log_result("GET /api/certifications", False, 
                                          "Certifications missing required fields", {'response': data})
                    else:
                        self.log_result("GET /api/certifications", False, 
                                      f"Expected at least 3 certifications, got {len(data)}")
                else:
                    self.log_result("GET /api/certifications", False, 
                                  "Response is not a list", {'response': data})
            else:
                self.log_result("GET /api/certifications", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("GET /api/certifications", False, f"Request failed: {str(e)}")
    
    def test_get_competencies(self):
        """Test GET /api/competencies endpoint"""
        try:
            response = requests.get(f"{BASE_URL}/competencies", timeout=10)
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    if len(data) >= 7:
                        # Check if all items are strings (competencies)
                        all_strings = all(isinstance(item, str) for item in data)
                        
                        if all_strings:
                            self.log_result("GET /api/competencies", True, 
                                          f"Retrieved {len(data)} core competencies: {data}")
                        else:
                            self.log_result("GET /api/competencies", False, 
                                          "Not all competencies are strings", {'response': data})
                    else:
                        self.log_result("GET /api/competencies", False, 
                                      f"Expected at least 7 competencies, got {len(data)}")
                else:
                    self.log_result("GET /api/competencies", False, 
                                  "Response is not a list", {'response': data})
            else:
                self.log_result("GET /api/competencies", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("GET /api/competencies", False, f"Request failed: {str(e)}")
    
    def test_post_contact(self):
        """Test POST /api/contact endpoint"""
        try:
            # Test data
            contact_data = {
                "name": "John Smith",
                "email": "john.smith@example.com",
                "message": "Hello Himanshu, I'm interested in discussing potential AI collaboration opportunities. Your portfolio showcases impressive work in machine learning and I'd love to connect."
            }
            
            response = requests.post(f"{BASE_URL}/contact", 
                                   json=contact_data, 
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            
            if response.status_code in [200, 201]:
                data = response.json()
                
                # Validate response structure
                required_fields = ['success', 'message']
                if all(field in data for field in required_fields):
                    if data.get('success'):
                        self.log_result("POST /api/contact", True, 
                                      f"Contact form submitted successfully: {data['message']}")
                    else:
                        self.log_result("POST /api/contact", False, 
                                      f"Contact submission failed: {data['message']}")
                else:
                    self.log_result("POST /api/contact", False, 
                                  "Response missing required fields", {'response': data})
            else:
                self.log_result("POST /api/contact", False, 
                              f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("POST /api/contact", False, f"Request failed: {str(e)}")
    
    def test_error_handling(self):
        """Test error handling for invalid requests"""
        try:
            # Test invalid contact data
            invalid_contact = {
                "name": "Test User",
                "email": "invalid-email",  # Invalid email format
                "message": "Test message"
            }
            
            response = requests.post(f"{BASE_URL}/contact", 
                                   json=invalid_contact, 
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            
            # Should return error for invalid email
            if response.status_code == 422:
                self.log_result("Error Handling", True, 
                              "Properly validates invalid email format")
            else:
                data = response.json() if response.headers.get('content-type', '').startswith('application/json') else response.text
                self.log_result("Error Handling", False, 
                              f"Expected 422 for invalid email, got {response.status_code}", 
                              {'response': data})
                
        except Exception as e:
            self.log_result("Error Handling", False, f"Request failed: {str(e)}")
    
    def run_all_tests(self):
        """Run all API tests"""
        print(f"🚀 Starting API tests for: {BASE_URL}")
        print("=" * 60)
        
        # Run all tests
        self.test_get_profile()
        self.test_get_skills()
        self.test_get_experience()
        self.test_get_education()
        self.test_get_projects()
        self.test_get_certifications()
        self.test_get_competencies()
        self.test_post_contact()
        self.test_error_handling()
        
        # Print summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        print(f"✅ Passed: {len(self.passed_tests)}")
        print(f"❌ Failed: {len(self.failed_tests)}")
        print(f"📈 Success Rate: {len(self.passed_tests)}/{len(self.results)} ({len(self.passed_tests)/len(self.results)*100:.1f}%)")
        
        if self.failed_tests:
            print(f"\n🔍 Failed Tests:")
            for test in self.failed_tests:
                print(f"   - {test}")
        
        return len(self.failed_tests) == 0

if __name__ == "__main__":
    tester = APITester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)