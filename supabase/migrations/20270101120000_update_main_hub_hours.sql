/*
  Update Edmonton Main Hub public hours.
  Monday to Saturday 8:00 AM – 8:00 PM; closed Sunday.
  Does not change AIM Performance West hours.
*/

UPDATE locations
SET
  hours = '{
    "monday": "8:00 AM – 8:00 PM",
    "tuesday": "8:00 AM – 8:00 PM",
    "wednesday": "8:00 AM – 8:00 PM",
    "thursday": "8:00 AM – 8:00 PM",
    "friday": "8:00 AM – 8:00 PM",
    "saturday": "8:00 AM – 8:00 PM",
    "sunday": "Closed"
  }'::jsonb,
  updated_at = now()
WHERE slug = 'edmonton-main-hub';
