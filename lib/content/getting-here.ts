/**
 * Patient-facing arrival details for the Edmonton Main Hub.
 * Every claim below is limited to facts checked against public sources
 * on 31 Dec 2026. Unverified items (lot time limits, stall counts in
 * patient copy) are omitted on purpose.
 */

export const MAIN_HUB_GETTING_HERE = {
  clinicName: 'Alberta Injury Management',
  buildingName: 'Centre 87',
  streetAddress: 'Unit 100, 4936 87 Street NW',
  city: 'Edmonton',
  region: 'AB',
  postalCode: 'T6E 5W3',
  phoneDisplay: '(780) 250-8188',
  latitude: 53.4863885,
  longitude: -113.4571817,
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Unit 100, 4936 87 Street NW, Edmonton, AB T6E 5W3'),
  mapsSearchUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Alberta Injury Management, 4936 87 Street NW, Edmonton, AB'),
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-113.4624%2C53.4836%2C-113.4520%2C53.4892&layer=mapnik&marker=53.4863885%2C-113.4571817',
  heading: 'Getting here',
  parkingHeading: 'Parking',
  parkingBody:
    'Free parking is available for patients in the on-site surface lot at Centre 87. Accessible parking is available.',
  transitHeading: 'Public transit',
  transitBody:
    'The nearest Edmonton Transit Service (ETS) bus stops are at 87 Street and 51 Avenue, about 250 metres from the clinic (stops 2297 and 2332). ETS routes 6 (Davies–Southgate) and 507 (Tamarack–Southgate) serve those stops.',
  drivingHeading: 'Driving',
  drivingBody:
    'The clinic is on 87 Street NW near 51 Avenue. Centre 87 listings note access from 51 Avenue, 75 Street, and Whitemud Drive.',
  accessibilityHeading: 'Entrance',
  accessibilityBody: 'The clinic lists a wheelchair accessible entrance.',
  bookingLine:
    'Free on-site parking is available. ETS routes 6 and 507 stop at 87 Street and 51 Avenue, about 250 metres from the clinic.',
  footerLine: 'Free on-site parking · ETS routes 6 and 507 nearby',
} as const;

export const MAIN_HUB_FULL_ADDRESS = `${MAIN_HUB_GETTING_HERE.streetAddress}, ${MAIN_HUB_GETTING_HERE.city}, ${MAIN_HUB_GETTING_HERE.region} ${MAIN_HUB_GETTING_HERE.postalCode}`;
