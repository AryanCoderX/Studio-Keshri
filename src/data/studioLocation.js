const studioSearch = 'Studio Keshri, Bhagalpur, Bihar, India';
const encodedStudioSearch = encodeURIComponent(studioSearch);

export const studioLocationLabel = 'Studio Keshri, Bhagalpur';
export const studioMapLink = `https://www.google.com/maps/search/?api=1&query=${encodedStudioSearch}`;
export const studioMapEmbed = `https://maps.google.com/maps?q=${encodedStudioSearch}&t=&z=16&ie=UTF8&iwloc=&output=embed`;
