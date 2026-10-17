import type { BusinessInfo } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: "RN DECORS",
  tagline: "Design Your Dream Into Reality",
  businessType: "Interior & Exterior Wall Panels",
  owner: {
    name: "Rahul Kumar",
    designation: "Proprietor",
  },
  phone: "7667147277",
  email: "rndecorsinterior@gmail.com",
  address: {
    line1: "Near New Bus Stand",
    line2: "Ward No. 2",
    city: "Sheohar",
    state: "Bihar",
    pincode: "843329",
    full: "Near New Bus Stand, Ward No. 2, Sheohar, Bihar – 843329",
  },
  gstin: "10JYKPK7574N1ZO",
  whatsappNumber: "917667147277",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.6120516629983!2d85.2912444!3d26.5164921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed45b98f24419b%3A0x633d735071df970f!2sSheohar%2C%20Bihar%20843329!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
};

export const getWhatsAppLink = (productName?: string) => {
  const text = productName
    ? `Hello RN DECORS, I am interested in ${productName}. Please share details and price.`
    : `Hello RN DECORS, I want to enquire about your interior and exterior wall panel materials.`;
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
};
