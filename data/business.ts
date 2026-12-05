// Add the studio's real WhatsApp number before launch.
// Use country code + mobile number, digits only (example format: 91XXXXXXXXXX).
// Leave empty until the owner confirms the correct number.
export const WHATSAPP_NUMBER = "";

export function getWhatsAppUrl(message: string): string | null {
  if (!WHATSAPP_NUMBER) return null;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
