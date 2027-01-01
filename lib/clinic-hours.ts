/**
 * Confirmed public hours for the Edmonton Main Hub clinic
 * (Unit 100, 4936 87 Street NW). Effective January 2027.
 */

export const MAIN_HUB_OPEN_MIN = 8 * 60;
export const MAIN_HUB_CLOSE_MIN = 20 * 60;

export const MAIN_HUB_HOURS_SUMMARY =
  'Monday to Saturday, 8:00 AM to 8:00 PM. Closed Sunday.';

export const MAIN_HUB_BOOKING_HOURS_LABEL =
  'Mon–Sat 8:00 AM–8:00 PM · Closed Sunday';

export const MAIN_HUB_DAY_HOURS = {
  Monday: '8:00 AM – 8:00 PM',
  Tuesday: '8:00 AM – 8:00 PM',
  Wednesday: '8:00 AM – 8:00 PM',
  Thursday: '8:00 AM – 8:00 PM',
  Friday: '8:00 AM – 8:00 PM',
  Saturday: '8:00 AM – 8:00 PM',
  Sunday: 'Closed',
} as const;

export const MAIN_HUB_CONFIG_HOURS = {
  monday: MAIN_HUB_DAY_HOURS.Monday,
  tuesday: MAIN_HUB_DAY_HOURS.Tuesday,
  wednesday: MAIN_HUB_DAY_HOURS.Wednesday,
  thursday: MAIN_HUB_DAY_HOURS.Thursday,
  friday: MAIN_HUB_DAY_HOURS.Friday,
  saturday: MAIN_HUB_DAY_HOURS.Saturday,
  sunday: MAIN_HUB_DAY_HOURS.Sunday,
} as const;

export const MAIN_HUB_OPENING_HOURS_SPECIFICATION = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    opens: '08:00',
    closes: '20:00',
  },
] as const;
