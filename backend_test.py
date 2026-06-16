import requests
import json

# Base URL from frontend/.env
BASE_URL = "https://game-day-proposal.preview.emergentagent.com"

def test_root_endpoint():
    """Test GET /api/ - expect Hello World"""
    print("\n=== Testing GET /api/ ===")
    try:
        response = requests.get(f"{BASE_URL}/api/", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "Hello World":
                print("✅ PASS: Root endpoint working correctly")
                return True
            else:
                print(f"❌ FAIL: Expected message 'Hello World', got {data}")
                return False
        else:
            print(f"❌ FAIL: Expected status 200, got {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ ERROR: {e}")
        return False


def test_notify_yes():
    """Test POST /api/notify/yes - expect {"ok": true, "emailed": true}"""
    print("\n=== Testing POST /api/notify/yes ===")
    try:
        response = requests.post(f"{BASE_URL}/api/notify/yes", timeout=10)
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("ok") == True:
                if data.get("emailed") == True:
                    print("✅ PASS: Email sent successfully")
                    return True
                else:
                    print("⚠️  WARNING: Response OK but emailed=false (check backend logs)")
                    return False
            else:
                print(f"❌ FAIL: Expected ok=true, got {data}")
                return False
        else:
            print(f"❌ FAIL: Expected status 200, got {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ ERROR: {e}")
        return False


def test_notify_complete():
    """Test POST /api/notify/complete with date/time/vibe"""
    print("\n=== Testing POST /api/notify/complete ===")
    payload = {
        "day": "2025-08-15",
        "time": "5:00 PM",
        "vibe": "tacos"
    }
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/notify/complete",
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=10
        )
        print(f"Status Code: {response.status_code}")
        print(f"Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("ok") == True:
                if data.get("emailed") == True:
                    print("✅ PASS: Email sent successfully with date details")
                    return True
                else:
                    print("⚠️  WARNING: Response OK but emailed=false (check backend logs)")
                    return False
            else:
                print(f"❌ FAIL: Expected ok=true, got {data}")
                return False
        else:
            print(f"❌ FAIL: Expected status 200, got {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ ERROR: {e}")
        return False


if __name__ == "__main__":
    print("=" * 60)
    print("BACKEND API TESTING - Email Notification Endpoints")
    print("=" * 60)
    
    results = {
        "GET /api/": test_root_endpoint(),
        "POST /api/notify/yes": test_notify_yes(),
        "POST /api/notify/complete": test_notify_complete()
    }
    
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    for endpoint, passed in results.items():
        status = "✅ PASS" if passed else "❌ FAIL"
        print(f"{status}: {endpoint}")
    
    total = len(results)
    passed = sum(results.values())
    print(f"\nTotal: {passed}/{total} tests passed")
    print("=" * 60)
