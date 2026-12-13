import { SeoConfig } from '../services/seo.service';

/**
 * Centralized Static SEO Metadata Configuration for Orhas
 * Static titles, descriptions, keywords, and OpenGraph values for each route.
 */
export const SEO_METADATA: Record<string, SeoConfig> = {
  home: {
    title: 'Orhas - Search & Book Flights and Hotels Worldwide',
    description: 'Search, compare, and book cheap flights and hotels to your favorite destinations worldwide with Orhas.',
    keywords: 'flights, hotels, cheap flights, flight booking, travel, airline tickets, hotel booking, Orhas',
    ogTitle: 'Orhas - Search & Book Flights and Hotels Worldwide',
    ogDescription: 'Search, compare, and book cheap flights and hotels to your favorite destinations worldwide with Orhas.',
    ogImage: 'images/og-home.jpg',
    robots: 'index, follow',
  },
  hotelsHome: {
    title: 'Hotels - Search & Book Hotels Worldwide - Orhas',
    description: 'Compare 1.4 million hotels and properties worldwide and book your stay with Orhas, priced in your currency.',
    keywords: 'hotels, hotel booking, cheap hotels, accommodation, Orhas hotels',
    ogTitle: 'Hotels - Search & Book Hotels Worldwide - Orhas',
    ogDescription: 'Compare 1.4 million hotels and properties worldwide and book your stay with Orhas, priced in your currency.',
    robots: 'index, follow',
  },
  aboutUs: {
    title: 'About Us - Orhas',
    description: 'Learn more about Orhas, our mission, vision, and how we deliver seamless flight and hotel booking experiences.',
    keywords: 'about Orhas, travel company, flight search engine, hotel booking, about us',
    ogTitle: 'About Us - Orhas',
    ogDescription: 'Learn more about Orhas, our mission, vision, and how we deliver seamless flight and hotel booking experiences.',
    robots: 'index, follow',
  },
  contactUs: {
    title: 'Contact Us & Customer Support - Orhas',
    description: 'Get in touch with Orhas customer support for assistance with flight bookings, hotel reservations, and inquiries.',
    keywords: 'contact Orhas, customer support, help center, flight help, hotel support',
    ogTitle: 'Contact Us & Customer Support - Orhas',
    ogDescription: 'Get in touch with Orhas customer support for assistance with flight bookings, hotel reservations, and inquiries.',
    robots: 'index, follow',
  },
  terms: {
    title: 'Terms & Conditions - Orhas',
    description: 'Read the official terms and conditions of service for using Orhas flight and hotel search and booking platform.',
    keywords: 'terms of service, terms and conditions, legal, Orhas terms',
    ogTitle: 'Terms & Conditions - Orhas',
    ogDescription: 'Read the official terms and conditions of service for using Orhas flight and hotel search and booking platform.',
    robots: 'index, follow',
  },
  privacyPolicy: {
    title: 'Privacy Policy - Orhas',
    description: 'Learn how Orhas collects, uses, protects, and respects your privacy and personal data.',
    keywords: 'privacy policy, data protection, privacy, Orhas privacy',
    ogTitle: 'Privacy Policy - Orhas',
    ogDescription: 'Learn how Orhas collects, uses, protects, and respects your privacy and personal data.',
    robots: 'index, follow',
  },
  flightResults: {
    title: 'Flight Search Results - Orhas',
    description: 'Compare best fares and schedules across top airlines on Orhas.',
    keywords: 'flight results, cheap flights, airline comparison, Orhas flights',
    ogTitle: 'Flight Search Results - Orhas',
    ogDescription: 'Compare best fares and schedules across top airlines on Orhas.',
    robots: 'noindex, follow',
  },
  flightCheckout: {
    title: 'Flight Checkout & Passenger Details - Orhas',
    description: 'Complete your passenger details and secure your flight booking on Orhas.',
    ogTitle: 'Flight Checkout - Orhas',
    ogDescription: 'Complete your passenger details and secure your flight booking on Orhas.',
    robots: 'noindex, nofollow',
  },
  paymentResult: {
    title: 'Booking Confirmation - Orhas',
    description: 'View your flight booking confirmation and e-ticket status on Orhas.',
    ogTitle: 'Booking Confirmation - Orhas',
    ogDescription: 'View your flight booking confirmation and e-ticket status on Orhas.',
    robots: 'noindex, nofollow',
  },
  userManagement: {
    title: 'Account Settings & Booking History - Orhas',
    description: 'Manage your profile details, passenger saved data, and view your flight and hotel booking history.',
    ogTitle: 'Account Settings - Orhas',
    ogDescription: 'Manage your profile details, passenger saved data, and view your flight and hotel booking history.',
    robots: 'noindex, nofollow',
  },
  hotelsResults: {
    title: 'Hotel Search Results - Orhas',
    description: 'Find and compare the best hotels at top destinations worldwide on Orhas.',
    keywords: 'hotel results, best hotels, hotel comparison, Orhas hotels',
    ogTitle: 'Hotel Search Results - Orhas',
    ogDescription: 'Find and compare the best hotels at top destinations worldwide on Orhas.',
    robots: 'noindex, follow',
  },
  hotelsRooms: {
    title: 'Hotel Rooms & Availability - Orhas',
    description: 'View available rooms, amenities, and prices for your selected hotel on Orhas.',
    ogTitle: 'Hotel Rooms - Orhas',
    ogDescription: 'View available rooms, amenities, and prices for your selected hotel on Orhas.',
    robots: 'noindex, follow',
  },
  hotelsCheckout: {
    title: 'Hotel Checkout & Guest Details - Orhas',
    description: 'Complete your guest details and secure your hotel booking on Orhas.',
    ogTitle: 'Hotel Checkout - Orhas',
    ogDescription: 'Complete your guest details and secure your hotel booking on Orhas.',
    robots: 'noindex, nofollow',
  },
  hotelsConfirmation: {
    title: 'Hotel Booking Confirmation - Orhas',
    description: 'View your hotel booking confirmation and reservation details on Orhas.',
    ogTitle: 'Hotel Booking Confirmation - Orhas',
    ogDescription: 'View your hotel booking confirmation and reservation details on Orhas.',
    robots: 'noindex, nofollow',
  },
};

/** Arabic text for the indexable pages (/ar/...). Anything not listed falls back to SEO_METADATA. */
export const SEO_METADATA_AR: Record<string, SeoConfig> = {
  home: {
    title: 'أورهاس - ابحث واحجز رحلات الطيران والفنادق حول العالم',
    ogTitle: 'أورهاس - ابحث واحجز رحلات الطيران والفنادق حول العالم',
    description: 'ابحث وقارن واحجز رحلات طيران وفنادق بأسعار مناسبة إلى وجهاتك المفضلة حول العالم مع أورهاس.',
    ogDescription: 'ابحث وقارن واحجز رحلات طيران وفنادق بأسعار مناسبة إلى وجهاتك المفضلة حول العالم مع أورهاس.',
    keywords: 'رحلات طيران, فنادق, طيران رخيص, حجز طيران, تذاكر طيران, حجز فنادق, أورهاس',
  },
  hotelsHome: {
    title: 'الفنادق - ابحث واحجز الفنادق حول العالم - أورهاس',
    ogTitle: 'الفنادق - ابحث واحجز الفنادق حول العالم - أورهاس',
    description: 'قارن بين ١٫٤ مليون فندق وعقار حول العالم واحجز إقامتك مع أورهاس بأسعار بعملتك.',
    ogDescription: 'قارن بين ١٫٤ مليون فندق وعقار حول العالم واحجز إقامتك مع أورهاس بأسعار بعملتك.',
    keywords: 'فنادق, حجز فنادق, فنادق رخيصة, إقامة, أورهاس فنادق',
  },
  aboutUs: {
    title: 'من نحن - أورهاس',
    ogTitle: 'من نحن - أورهاس',
    description: 'تعرّف على أورهاس ورسالتنا ورؤيتنا وكيف نجعل حجز الطيران والفنادق أسهل.',
    ogDescription: 'تعرّف على أورهاس ورسالتنا ورؤيتنا وكيف نجعل حجز الطيران والفنادق أسهل.',
    keywords: 'عن أورهاس, شركة سفر, محرك بحث طيران, حجز فنادق, من نحن',
  },
  contactUs: {
    title: 'اتصل بنا وخدمة العملاء - أورهاس',
    ogTitle: 'اتصل بنا وخدمة العملاء - أورهاس',
    description: 'تواصل مع خدمة عملاء أورهاس للمساعدة في حجوزات الطيران والفنادق والاستفسارات.',
    ogDescription: 'تواصل مع خدمة عملاء أورهاس للمساعدة في حجوزات الطيران والفنادق والاستفسارات.',
    keywords: 'اتصل بأورهاس, خدمة العملاء, مركز المساعدة, دعم الحجوزات',
  },
  terms: {
    title: 'الشروط والأحكام - أورهاس',
    ogTitle: 'الشروط والأحكام - أورهاس',
    description: 'اقرأ الشروط والأحكام الرسمية لاستخدام منصة أورهاس للبحث عن رحلات الطيران والفنادق وحجزها.',
    ogDescription: 'اقرأ الشروط والأحكام الرسمية لاستخدام منصة أورهاس للبحث عن رحلات الطيران والفنادق وحجزها.',
    keywords: 'شروط الخدمة, الشروط والأحكام, أورهاس',
  },
  privacyPolicy: {
    title: 'سياسة الخصوصية - أورهاس',
    ogTitle: 'سياسة الخصوصية - أورهاس',
    description: 'تعرّف على كيفية جمع أورهاس لبياناتك الشخصية واستخدامها وحمايتها.',
    ogDescription: 'تعرّف على كيفية جمع أورهاس لبياناتك الشخصية واستخدامها وحمايتها.',
    keywords: 'سياسة الخصوصية, حماية البيانات, الخصوصية, أورهاس',
  },
};
