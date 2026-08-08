# Payment gateway Integration Stub
class UPIPaymentGateway:
    @classmethod
    def initiate_transaction(cls, vpa: str, amount: float) -> str:
        print(f"[UPI GATEWAY] Transaction initiated for ₹{amount} to VPA {vpa}")
        return "UPI-TXN-MOCK-992211"
