// Site-wide settings. Values marked TODO need the client's real details.
export const SITE = {
  name: 'Adaeze Africa Group Ltd',
  email: 'info@adaezeafrica.com',
  region: 'Marsabit, Samburu and Isiolo, Northern Kenya',
  // TODO: client to supply the Instagram profile URL. While empty, the footer hides the link.
  instagram: import.meta.env.VITE_INSTAGRAM_URL || '',
  // Form endpoint (Formspree, Getform, Basin or your own API that accepts JSON POST).
  // While empty, the contact form opens a prefilled email instead.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT || '',
};
