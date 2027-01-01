export const WHATSAPP_GROUP_INVITE_URL =
  "https://chat.whatsapp.com/CnCKsQzANBLCpJ2zR9Tspe";

const SOLUTIONS_WHATSAPP_URL = "https://wa.me/917607104099";

export const getSolutionsWhatsAppUrl = (message) =>
  `${SOLUTIONS_WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
