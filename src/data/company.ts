export const company = {
  name: "EURO FORGE",
  tagline: "Engineered tooling. Built to work.",
  description: "Euro Forge manufactures and exports automotive hand tools with a catalogue spanning wheel, socket, drive, workshop and specialist service tools.",
  location: "Jalandhar, Punjab, India",
  streetAddress: "Waryana Industrial Complex, Kapurthala Road",
  address: "Waryana Industrial Complex, Kapurthala Road, Jalandhar 144021, Punjab, India.",
  airportAccess: "Approximately 340 km from Indira Gandhi International Airport and 1 hour from Amritsar Airport.",
  phones: ["+91 98148 34875", "+91 81958 00875"],
  whatsapp: "+91 81958 00875",
  coordinates: { latitude: 31.338083, longitude: 75.520927 },
  emails: ["amit@euroforge.co.in", "harshit@euroforge.co.in", "infoeuroforge@gmail.com"],
  established: 2007,
  productionUnits: 5,
};

/** Opens the WhatsApp app (or WhatsApp Web on desktop) with a chat to Euro Forge. */
export const whatsappChatUrl = `https://wa.me/${company.whatsapp.replace(/\D/g, "")}`;

/**
 * Opens Google Maps (app on mobile) with a pin on the factory's exact coordinates.
 * A coordinate search keeps the raw pin; the /maps/dir/ form snaps to the nearest business listing.
 */
export const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${company.coordinates.latitude}%2C${company.coordinates.longitude}`;
