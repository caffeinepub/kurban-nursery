export function calculateDeliveryCharge(pinCode: string): number {
  // For simplicity, we're using a basic calculation
  // In a real app, you would calculate distance based on pin code
  // For now, we'll assume pins starting with certain digits are within 5km
  
  if (!pinCode || pinCode.length !== 6) {
    return 50; // Default to paid delivery if pin code is invalid
  }

  // This is a simplified logic - in production, you'd use a proper distance API
  // For demo purposes, we'll consider some pin codes as within 5km
  const localPinPrefixes = ['227', '228']; // Example local area codes
  const isLocal = localPinPrefixes.some(prefix => pinCode.startsWith(prefix));
  
  return isLocal ? 0 : 50;
}
