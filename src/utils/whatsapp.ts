import { BUSINESS_INFO } from '../data/business';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encoded}`;
}

export function buildGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    'Hello Kalamkaari Home Decor, I would like to know more about your home decor collections and store details.'
  );
}

export function buildProductWhatsAppUrl(productName: string): string {
  return buildWhatsAppUrl(
    `Hello Kalamkaari Home Decor, I am interested in your ${productName}. Please share the details.`
  );
}

export function buildRentalWhatsAppUrl(rentalName: string): string {
  return buildWhatsAppUrl(
    `Hello Kalamkaari Home Decor, I would like to enquire about renting ${rentalName}. Please share the availability and details.`
  );
}

export function buildContactFormWhatsAppUrl(params: {
  name: string;
  phone: string;
  location: string;
  message: string;
}): string {
  return buildWhatsAppUrl(
    `Hello Kalamkaari Home Decor,\n\nName: ${params.name}\nPhone: ${params.phone}\nLocation: ${params.location}\nEnquiry: ${params.message}`
  );
}
