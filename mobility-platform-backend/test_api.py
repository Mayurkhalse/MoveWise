import urllib.request
import urllib.parse
import json

BASE_URL = "http://localhost:8000"

def make_request(path, method="GET", data=None, token=None):
    url = f"{BASE_URL}{path}"
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    
    req_data = json.dumps(data).encode("utf-8") if data else None
    req = urllib.request.Request(url, data=req_data, headers=headers, method=method)
    
    try:
        with urllib.request.urlopen(req) as response:
            return response.status, json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8")

def test_flow():
    print("Testing backend API flow...")
    
    # 1. Health check
    status, res = make_request("/")
    print(f"Health Check: {status} -> {res}")
    assert status == 200
    
    # 2. Register OTP
    phone = "+919876543210"
    status, res = make_request(f"/auth/otp/send?phone_number={urllib.parse.quote(phone)}", method="POST")
    print(f"Send OTP: {status} -> {res}")
    assert status == 200
    simulated_otp = res["simulated_otp"]
    
    # 3. Verify OTP (Registration / Login)
    status, res = make_request("/auth/otp/verify", method="POST", data={"phone_number": phone, "otp": simulated_otp})
    print(f"Verify OTP: {status} -> {res}")
    assert status == 200
    token = res["access_token"]
    
    # 4. Profile
    status, res = make_request("/users/profile", token=token)
    print(f"Get Profile: {status} -> {res}")
    assert status == 200

    # 5. Wallet balance
    status, res = make_request("/commute/wallet", token=token)
    print(f"Wallet Balance: {status} -> {res}")
    assert status == 200

    # 6. Wallet Deposit
    status, res = make_request("/commute/wallet/deposit", method="POST", data={"amount": 500.0}, token=token)
    print(f"Wallet Deposit: {status} -> {res}")
    assert status == 200
    
    print("\n--- ALL BACKEND TEST CASES PASSED SUCCESSFULLY ---")

if __name__ == "__main__":
    test_flow()
