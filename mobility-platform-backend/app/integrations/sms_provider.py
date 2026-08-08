# SMS provider Integration Stub
class SMSDispatchProvider:
    @classmethod
    def dispatch_sms(cls, phone_number: str, message: str) -> bool:
        print(f"[SMS INTEGRATION GATEWAY] Sent to {phone_number}: {message}")
        return True
