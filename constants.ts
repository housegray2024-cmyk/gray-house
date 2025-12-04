import { PropertyImage, Review, FaqItem } from './types';

// Images provided by the user
const NEW_IMAGE_URL = 'https://i.postimg.cc/HxsVk2nf/IMG_20241130_WA0030.jpg';
const PREVIOUS_IMAGE_URL = 'https://i.postimg.cc/0yD6WjLr/20251022_105517_092304.jpg';
const NEW_BELOW_IMAGE_URL = 'https://i.postimg.cc/bvPZK8hd/IMG_20241123_WA0022.jpg';
const LATEST_GALLERY_IMAGE = 'https://i.postimg.cc/zfYh8KnZ/IMG_20250323_WA0024.jpg';
const GALLERY_IMAGE_ADDITION = 'https://i.postimg.cc/C55BmNV2/IMG_20250323_WA0013.jpg';

// New images added in recent step
const GALLERY_EXTRA_1 = 'https://i.postimg.cc/RZHtkXJR/IMG_20250323_WA0029.jpg';
const GALLERY_EXTRA_2 = 'https://i.postimg.cc/BZm2H8Gg/IMG_20250323_WA0032.jpg';
const GALLERY_EXTRA_3 = 'https://i.postimg.cc/mgz3bTJ3/IMG_20251023_WA0018.jpg';
const GALLERY_EXTRA_4 = 'https://i.postimg.cc/Y0CgT7Q1/IMG_20250505_WA0036.jpg';

export const IMAGES: PropertyImage[] = [
  // Primary slots (Hero, Rates, Gallery Main) use the NEW image
  { id: 'living-1', url: NEW_IMAGE_URL, alt: 'The Gray House - Main View', category: 'living' }, 
  { id: 'balcony-2', url: NEW_IMAGE_URL, alt: 'The Gray House - Terrace View', category: 'exterior' },
  
  // Secondary slots mix the previous image for variety
  { id: 'living-wide', url: NEW_BELOW_IMAGE_URL, alt: 'The Gray House - Interior', category: 'living' },
  { id: 'kitchen-main', url: GALLERY_EXTRA_1, alt: 'The Gray House - Kitchen', category: 'kitchen' },
  
  // Gallery grid mix
  { id: 'kitchen-bar', url: GALLERY_IMAGE_ADDITION, alt: 'The Gray House - Detail', category: 'kitchen' },
  { id: 'bathroom-vanity', url: LATEST_GALLERY_IMAGE, alt: 'The Gray House - Interior Detail', category: 'living' },
  { id: 'balcony-1', url: GALLERY_EXTRA_2, alt: 'The Gray House - Exterior', category: 'exterior' },
  { id: 'bathroom-shower', url: PREVIOUS_IMAGE_URL, alt: 'The Gray House - Shower', category: 'bathroom' },
  
  // Extra placeholders for extended gallery
  { id: 'extra-1', url: GALLERY_EXTRA_3, alt: 'The Gray House - Bedroom View', category: 'bedroom' },
  { id: 'extra-2', url: GALLERY_EXTRA_4, alt: 'The Gray House - Property View', category: 'exterior' },
  { id: 'extra-3', url: NEW_BELOW_IMAGE_URL, alt: 'The Gray House - Living Area', category: 'living' },
  { id: 'extra-4', url: GALLERY_EXTRA_1, alt: 'The Gray House - Detail', category: 'kitchen' },
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    date: "October 2023",
    rating: 5,
    text: "The apartment was spotless and the views from the balcony were breathtaking. The host made check-in incredibly easy. Highly recommend for a peaceful getaway.",
    source: 'Airbnb'
  },
  {
    id: 2,
    name: "Michael Chen",
    date: "September 2023",
    rating: 5,
    text: "Modern, comfortable, and exactly like the photos. The kitchen was well-stocked and the beds were very comfortable. Will stay again!",
    source: 'Google'
  },
  {
    id: 3,
    name: "Emma Thompson",
    date: "August 2023",
    rating: 5,
    text: "Perfect location. Quiet and private but close to everything we needed. The interior design is lovely and feels very high-end.",
    source: 'Airbnb'
  }
];

export const FAQS: FaqItem[] = [
  {
    question: "What are the check-in and check-out times?",
    answer: "Flexible on demand."
  },
  {
    question: "Is there parking available?",
    answer: "Yes, we provide complimentary private parking on the premises for one vehicle. Additional street parking is available nearby."
  },
  {
    question: "Do you have high-speed internet?",
    answer: "Absolutely. We offer complimentary high-speed fiber Wi-Fi, perfect for streaming entertainment or remote work."
  },
  {
    question: "What is your cancellation policy?",
    answer: "Full refund for cancellations made within 48 hours of booking, if the check-in date is at least 14 days away. 50% refund for cancellations made at least 7 days before check-in."
  }
];

export const CONTACT_INFO = {
  email: "housegray2024@gmail.com",
  phone: "70 757 380",
  whatsapp: "https://wa.me/96170757380", // Assumed +961 for 70... numbers, standard format for WhatsApp API
  instagram: "https://www.instagram.com/thegrayhouse2024",
  instagramHandle: "@thegrayhouse2024",
  address: "Ghine, Keserwan, Lebanon"
};