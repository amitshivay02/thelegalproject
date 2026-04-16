#!/usr/bin/env python3
"""
Backend API Testing for The Legal Project
Tests the health check and courses endpoints
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from user request
BASE_URL = "https://101d4c13-df89-4a77-9f54-4bb3a9e70005.preview.emergentagent.com/api"

def test_health_endpoint():
    """Test the health check endpoint"""
    print("=" * 60)
    print("Testing Health Check Endpoint")
    print("=" * 60)
    
    try:
        url = f"{BASE_URL}/health"
        print(f"Testing URL: {url}")
        
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response: {json.dumps(data, indent=2)}")
            
            # Validate response structure
            if "status" in data and data["status"] == "ok":
                print("✅ Health endpoint working correctly")
                print("✅ Status field is 'ok'")
                
                if "message" in data:
                    print("✅ Message field present")
                if "timestamp" in data:
                    print("✅ Timestamp field present")
                    
                return True
            else:
                print("❌ Health endpoint response missing 'status: ok'")
                return False
        else:
            print(f"❌ Health endpoint returned status code: {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Error connecting to health endpoint: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ Invalid JSON response from health endpoint: {e}")
        return False
    except Exception as e:
        print(f"❌ Unexpected error testing health endpoint: {e}")
        return False

def test_courses_endpoint():
    """Test the courses endpoint"""
    print("\n" + "=" * 60)
    print("Testing Courses Endpoint")
    print("=" * 60)
    
    try:
        url = f"{BASE_URL}/courses"
        print(f"Testing URL: {url}")
        
        response = requests.get(url, timeout=10)
        print(f"Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"Response structure: {list(data.keys())}")
            
            # Validate response structure
            if "courses" in data:
                courses = data["courses"]
                print(f"✅ 'courses' field present")
                print(f"Number of courses: {len(courses)}")
                
                if len(courses) == 6:
                    print("✅ Correct number of courses (6)")
                    
                    # Validate course structure
                    required_fields = ["id", "title", "instructor", "badge", "price", "category"]
                    all_valid = True
                    
                    for i, course in enumerate(courses):
                        print(f"\nCourse {i+1}: {course.get('title', 'Unknown')}")
                        for field in required_fields:
                            if field in course:
                                print(f"  ✅ {field}: {course[field]}")
                            else:
                                print(f"  ❌ Missing field: {field}")
                                all_valid = False
                    
                    if all_valid:
                        print("\n✅ All courses have required fields")
                        return True
                    else:
                        print("\n❌ Some courses missing required fields")
                        return False
                else:
                    print(f"❌ Expected 6 courses, got {len(courses)}")
                    return False
            else:
                print("❌ Response missing 'courses' field")
                print(f"Response: {json.dumps(data, indent=2)}")
                return False
        else:
            print(f"❌ Courses endpoint returned status code: {response.status_code}")
            print(f"Response: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Error connecting to courses endpoint: {e}")
        return False
    except json.JSONDecodeError as e:
        print(f"❌ Invalid JSON response from courses endpoint: {e}")
        return False
    except Exception as e:
        print(f"❌ Unexpected error testing courses endpoint: {e}")
        return False

def main():
    """Run all backend tests"""
    print("Starting Backend API Tests for The Legal Project")
    print(f"Base URL: {BASE_URL}")
    print(f"Test Time: {datetime.now().isoformat()}")
    
    # Test results
    health_result = test_health_endpoint()
    courses_result = test_courses_endpoint()
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    print(f"Health Endpoint: {'✅ PASS' if health_result else '❌ FAIL'}")
    print(f"Courses Endpoint: {'✅ PASS' if courses_result else '❌ FAIL'}")
    
    if health_result and courses_result:
        print("\n🎉 All backend tests PASSED!")
        return 0
    else:
        print("\n⚠️  Some backend tests FAILED!")
        return 1

if __name__ == "__main__":
    sys.exit(main())