/* ==========================================================================
   FRAME & VOWS — Central Studio Configuration
   Edit these values to customize studio branding, contact details & WhatsApp.
   ========================================================================== */

export const STUDIO_CONFIG = {
  studioName: 'FRAME & VOWS',
  studioSubline: 'Delhi NCR · Fine Art Weddings',
  city: 'New Delhi & Gurugram, Delhi NCR',
  addressLine1: 'Studio 14, Courtyard Lane (Placeholder Address)',
  addressLine2: 'Mehrauli Heritage District, New Delhi 110030',
  hours: 'Tuesday – Sunday · By Appointment Only',

  // Placeholder contact information — replace before live deployment
  phoneDisplay: '+91 98100 00000',
  phoneHref: 'tel:+919810000000',
  whatsappNumber: '919810000000', // Country code + number, digits only (no + or spaces)
  whatsappDefaultMessage:
    'Hello Frame & Vows, we would like to enquire about wedding photography availability.',
  email: 'hello@frameandvows.example',
  instagramHandle: '@frameandvows.studio',
  instagramUrl: 'https://www.instagram.com/',

  // Demo agency credit
  demoAgencyName: 'Vecturo',
  demoAgencyNote: 'Concept demonstration crafted by Vecturo for wedding photography studios in Delhi NCR.',

  // Navigation routes (clean folder paths)
  navLinks: [
    { label: 'Home', href: '/', id: 'home' },
    { label: 'Portfolio', href: '/portfolio/', id: 'portfolio' },
    { label: 'Services', href: '/services/', id: 'services' },
    { label: 'About', href: '/about/', id: 'about' },
    { label: 'Contact', href: '/contact/', id: 'contact' },
  ],
};

export function getWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || STUDIO_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${STUDIO_CONFIG.whatsappNumber}?text=${text}`;
}
