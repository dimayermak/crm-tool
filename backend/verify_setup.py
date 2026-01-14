import requests
import sys

BASE_URL = "http://127.0.0.1:8000"

def test_health():
    print("Testing Health Check...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        assert response.status_code == 200
        assert response.json()["status"] == "ok"
        print("✅ Health Check Passed")
    except Exception as e:
        print(f"❌ Health Check Failed: {e}")
        sys.exit(1)

def test_contacts():
    print("\nTesting Contacts...")
    # Create
    contact_data = {"name": "Alice Code", "email": "alice@example.com"}
    response = requests.post(f"{BASE_URL}/contacts/", json=contact_data)
    assert response.status_code == 201
    contact_id = response.json()["id"]
    print(f"✅ Created Contact ID: {contact_id}")

    # Read
    response = requests.get(f"{BASE_URL}/contacts/{contact_id}")
    assert response.status_code == 200
    assert response.json()["name"] == "Alice Code"
    print("✅ Read Contact")

    # Update
    response = requests.put(f"{BASE_URL}/contacts/{contact_id}", json={"company": "Tech Corp"})
    assert response.status_code == 200
    assert response.json()["company"] == "Tech Corp"
    print("✅ Updated Contact")

    # Delete
    response = requests.delete(f"{BASE_URL}/contacts/{contact_id}")
    assert response.status_code == 204
    print("✅ Deleted Contact")

    # Verify Delete
    response = requests.get(f"{BASE_URL}/contacts/{contact_id}")
    assert response.status_code == 404
    print("✅ Verified Deletion")

def main():
    try:
        test_health()
        test_contacts()
        # Similar tests can be added for deals and tasks, but contacts covers the pattern.
        print("\nAll tests passed successfully!")
    except AssertionError as e:
        print(f"❌ Assertion Failed: {e}")
    except Exception as e:
        print(f"❌ An error occurred: {e}")

if __name__ == "__main__":
    main()
