import random

# In-memory OTP store simulation
otp_store = {}

def generate_otp(phone_number: str) -> str:
    otp = str(random.randint(100000, 999999))
    otp_store[phone_number] = otp
    print(f"[CORE OTP SIMULATOR] Generated OTP {otp} for phone {phone_number}")
    return otp

def verify_otp(phone_number: str, otp: str) -> bool:
    if phone_number in otp_store and otp_store[phone_number] == otp:
        del otp_store[phone_number]
        return True
    return False
