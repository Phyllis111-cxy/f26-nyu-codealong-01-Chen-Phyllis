// ASSIGNMENT 6: store project content in an array of objects.

const quests = [

  // LIMITED-TIME EVENTS


  {
    "id": 1,
    "title": "UGG Holiday Card Station",
    "shortName": "UGG Pop-up",
    "duration": 30,
    "category": "Pop-ups",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "UGG Fifth Avenue, 530 Fifth Avenue, New York, NY 10036",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-12-04",
    "endDate": "2026-12-24",
    "openingHours": "10 AM - 7 PM",
    "rsvp": "Walk-in, no reservation required",
    "source": "Hey Free NYC",
    "eventLink": "https://heyfreenyc.com/events/free-holiday-card-station-ugg-nyc-2026",
    "stamp": "Holiday Card Maker",
    "description": "Make a free holiday card at the UGG store."
  },
  {
    "id": 2,
    "title": "Wells Fargo Holiday Carousel",
    "shortName": "Holiday Carousel",
    "duration": 30,
    "category": "Pop-ups",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Public Square & Gardens at Hudson Yards",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-12-03",
    "endDate": "2026-12-30",
    "openingHours": "Check source",
    "rsvp": "Check source",
    "source": "Hudson Yards",
    "eventLink": "https://www.hudsonyardsnewyork.com/shine-bright-hudson-yards/",
    "stamp": "Carousel Rider",
    "description": "Enjoy a free carousel ride at Hudson Yards."
  },
  {
    "id": 3,
    "title": "Melixir x TESO Life Holiday Pop-up",
    "shortName": "Melixir Pop-up",
    "duration": 30,
    "category": "Pop-ups",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "TESO Life Koreatown, 1265 Broadway, New York, NY 10001",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-12-01",
    "endDate": "2026-12-28",
    "openingHours": "Daily, 3–8 PM. Giveaway hours vary.",
    "rsvp": "Walk-ins welcome",
    "source": "The City Edit",
    "eventLink": "https://www.thecityeditnyc.com/event/melixir-teso-life-koreatown-holiday-pop-up-2026",
    "stamp": "Beauty Explorer",
    "description": "Discover a seasonal skincare brand pop-up."
  },
  {
    "id": 4,
    "title": "Union Square Holiday Market",
    "shortName": "Union Square",
    "duration": 60,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Union Square Park, 14th Street & Union Square West",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-11-12",
    "endDate": "2026-12-24",
    "openingHours": "Check source",
    "rsvp": "Not required",
    "source": "Urbanspace Markets",
    "eventLink": "https://urbanspacemarkets.com/pages/choose-your-market",
    "stamp": "Holiday Market Hunter",
    "description": "Browse holiday stalls for free. Shopping and food cost extra."
  },
  {
    "id": 5,
    "title": "Bryant Park Holiday Shops",
    "shortName": "Bryant Park",
    "duration": 60,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Bryant Park, 42nd Street & Sixth Avenue",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-10-28",
    "endDate": "2027-01-03",
    "openingHours": "Check source",
    "rsvp": "Not required",
    "source": "Urbanspace Markets",
    "eventLink": "https://urbanspacemarkets.com/pages/choose-your-market",
    "stamp": "Winter Village Explorer",
    "description": "Browse seasonal shops and enjoy the festive atmosphere."
  },
  {
    "id": 6,
    "title": "Grand Central Holiday Fair",
    "shortName": "GCT Fair",
    "duration": 45,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Vanderbilt Hall, Grand Central Terminal",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-11-09",
    "endDate": "2026-12-24",
    "openingHours": "Check source",
    "rsvp": "Not required",
    "source": "NYC Holiday Markets Guide",
    "eventLink": "https://www.newyorkexplained.com/guides/nyc-holiday-markets/",
    "stamp": "Grand Central Collector",
    "description": "Discover handmade gifts at an indoor holiday market."
  },
  {
    "id": 7,
    "title": "Columbus Circle Holiday Market",
    "shortName": "Columbus Circle",
    "duration": 60,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Columbus Circle, 59th Street & Broadway",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-12-01",
    "endDate": "2026-12-31",
    "openingHours": "Check source",
    "rsvp": "Not required",
    "source": "Urbanspace Markets",
    "eventLink": "https://urbanspacemarkets.com/pages/choose-your-market",
    "stamp": "Circle Market Explorer",
    "description": "Explore festive stalls beside Central Park."
  },
  {
    "id": 8,
    "title": "Herald Holiday Fair",
    "shortName": "Herald Square",
    "duration": 45,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Herald Square, 34th Street & Broadway",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-12-02",
    "endDate": "2027-01-02",
    "openingHours": "Check source",
    "rsvp": "Not required",
    "source": "Urbanspace Markets",
    "eventLink": "https://urbanspacemarkets.com/pages/choose-your-market",
    "stamp": "Herald Holiday Explorer",
    "description": "Explore a seasonal fair in Midtown. Purchases cost extra."
  },
  {
    "id": 9,
    "title": "Shine Bright at Hudson Yards",
    "shortName": "Hudson Yards",
    "duration": 30,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Hudson Yards",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-11-16",
    "endDate": "2027-01-07",
    "openingHours": "Check source",
    "rsvp": "Check source",
    "source": "Hudson Yards",
    "eventLink": "https://www.hudsonyardsnewyork.com/shine-bright-hudson-yards/",
    "stamp": "City Lights Collector",
    "description": "Discover festive lights and holiday decorations."
  },
  {
    "id": 10,
    "title": "Welcome to Chinatown Holiday Market",
    "shortName": "Chinatown Market",
    "duration": 60,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Welcome to Chinatown Hub, 115 Bowery",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-11-20",
    "endDate": "2026-12-24",
    "openingHours": "Check source",
    "rsvp": "Check source",
    "source": "Welcome to Chinatown",
    "eventLink": "https://welcometochinatown.com/holiday-market-2026",
    "stamp": "Chinatown Holiday Hunter",
    "description": "Discover local makers and small businesses in Chinatown."
  },
  {
    "id": 11,
    "title": "FAD Holiday Pop-up at DUMBO",
    "shortName": "DUMBO Market",
    "duration": 60,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Empire Stores, DUMBO",
    "borough": "Brooklyn",
    "eventType": "Limited",
    "startDate": "2026-11-30",
    "endDate": "2026-12-20",
    "openingHours": "Selected dates - check source",
    "rsvp": "Check source",
    "source": "Empire Stores",
    "eventLink": "https://www.empirestoresdumbo.com/events/fad-market-holiday-pop-up-dumbo",
    "stamp": "Brooklyn Maker Hunter",
    "description": "Browse creative goods from independent makers."
  },
  {
    "id": 12,
    "title": "Holidays at Bella Abzug Park",
    "shortName": "Bella Abzug",
    "duration": 30,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Bella Abzug Park",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-11-21",
    "endDate": "2026-12-13",
    "openingHours": "Selected dates - check source",
    "rsvp": "Check source",
    "source": "Holidays At The Park",
    "eventLink": "https://holidaysattheparknyc.com/",
    "stamp": "Holiday Park Explorer",
    "description": "Enjoy seasonal activities in a neighborhood park."
  },

  // RECURRING EVENTS

  {
    "id": 13,
    "title": "Whitney Free Friday Nights",
    "shortName": "Whitney",
    "duration": 120,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Whitney Museum of American Art",
    "borough": "Manhattan",
    "eventType": "Recurring",
    "startDate": "",
    "endDate": "",
    "openingHours": "Fridays, 5 PM - 10 PM",
    "rsvp": "Check ticket availability",
    "source": "Whitney Museum",
    "eventLink": "https://whitney.org/visit/free-admission",
    "stamp": "Friday Art Explorer",
    "description": "Spend a Friday evening discovering American art."
  },
  {
    "id": 14,
    "title": "Morgan Library Free Fridays",
    "shortName": "Morgan Library",
    "duration": 60,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "The Morgan Library & Museum",
    "borough": "Manhattan",
    "eventType": "Recurring",
    "startDate": "",
    "endDate": "",
    "openingHours": "Fridays, 5 PM - 8 PM",
    "rsvp": "Check source",
    "source": "NYC Cultural Affairs",
    "eventLink": "https://www.nyc.gov/site/dcla/resources/free-and-suggested-admission.page",
    "stamp": "Library Time Traveler",
    "description": "Discover historic books, manuscripts and beautiful interiors."
  },
  {
    "id": 15,
    "title": "Jewish Museum Free Saturdays",
    "shortName": "Jewish Museum",
    "duration": 90,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "The Jewish Museum",
    "borough": "Manhattan",
    "eventType": "Recurring",
    "startDate": "",
    "endDate": "",
    "openingHours": "Saturdays - check source",
    "rsvp": "Check source",
    "source": "NYC Cultural Affairs",
    "eventLink": "https://www.nyc.gov/site/dcla/resources/free-and-suggested-admission.page",
    "stamp": "Culture Collector",
    "description": "Explore art, history and cultural exhibitions."
  },
  {
    "id": 16,
    "title": "Museum of the Moving Image Free Thursdays",
    "shortName": "Moving Image",
    "duration": 120,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Museum of the Moving Image, Astoria",
    "borough": "Queens",
    "eventType": "Recurring",
    "startDate": "",
    "endDate": "",
    "openingHours": "Thursday free admission - check source",
    "rsvp": "Check source",
    "source": "NYC Cultural Affairs",
    "eventLink": "https://www.nyc.gov/site/dcla/resources/free-and-suggested-admission.page",
    "stamp": "Film Explorer",
    "description": "Explore the world of film, television and digital media."
  },
  {
    "id": 17,
    "title": "Museum of the City of New York Free Wednesdays",
    "shortName": "NYC Museum",
    "duration": 90,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Museum of the City of New York",
    "borough": "Manhattan",
    "eventType": "Recurring",
    "startDate": "",
    "endDate": "2026-12-30",
    "openingHours": "Wednesdays - check source",
    "rsvp": "Check source",
    "source": "NYC Cultural Affairs",
    "eventLink": "https://www.nyc.gov/site/dcla/resources/free-and-suggested-admission.page",
    "stamp": "New York Historian",
    "description": "Learn about the people and stories that shaped New York City."
  },
  {
    "id": 18,
    "title": "Japan Society Free First Friday",
    "shortName": "Japan Society",
    "duration": 60,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Japan Society Gallery",
    "borough": "Manhattan",
    "eventType": "Recurring",
    "startDate": "",
    "endDate": "",
    "openingHours": "First Friday of the month, 5 PM - 7 PM",
    "rsvp": "Check source",
    "source": "NYC Cultural Affairs",
    "eventLink": "https://www.nyc.gov/site/dcla/resources/free-and-suggested-admission.page",
    "stamp": "Japanese Art Explorer",
    "description": "Discover Japanese art during a free gallery session."
  },
  {
    "id": 19,
    "title": "Poster House Free Fridays",
    "shortName": "Poster House",
    "duration": 60,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Poster House, Chelsea",
    "borough": "Manhattan",
    "eventType": "Recurring",
    "startDate": "",
    "endDate": "",
    "openingHours": "Fridays - check source",
    "rsvp": "Check source",
    "source": "NYC Cultural Affairs",
    "eventLink": "https://www.nyc.gov/site/dcla/resources/free-and-suggested-admission.page",
    "stamp": "Design Detective",
    "description": "Discover graphic design and visual storytelling through posters."
  },
  {
    "id": 20,
    "title": "Brooklyn Botanic Garden Winter Weekdays",
    "shortName": "Brooklyn Botanic",
    "duration": 120,
    "category": "Wellness & Outdoor",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Brooklyn Botanic Garden",
    "borough": "Brooklyn",
    "eventType": "Recurring",
    "startDate": "2026-12-01",
    "endDate": "2027-02-28",
    "openingHours": "Winter weekdays - check source",
    "rsvp": "Check source",
    "source": "NYC Cultural Affairs",
    "eventLink": "https://www.nyc.gov/site/dcla/resources/free-and-suggested-admission.page",
    "stamp": "Winter Garden Explorer",
    "description": "Enjoy a peaceful garden visit during pay-what-you-wish winter weekdays."
  },

  // ANYTIME QUESTS

  {
    "id": 21,
    "title": "MoMA PS1 Contemporary Art",
    "shortName": "MoMA PS1",
    "duration": 120,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "MoMA PS1, Long Island City",
    "borough": "Queens",
    "eventType": "Anytime",
    "startDate": "",
    "endDate": "",
    "openingHours": "Check museum hours",
    "rsvp": "Check source",
    "source": "MoMA",
    "eventLink": "https://www.moma.org/visit/?location=ps1",
    "stamp": "Contemporary Art Hunter",
    "description": "Discover contemporary art in a former school building."
  },
  {
    "id": 22,
    "title": "National Museum of the American Indian",
    "shortName": "NMAI",
    "duration": 60,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Alexander Hamilton U.S. Custom House",
    "borough": "Manhattan",
    "eventType": "Anytime",
    "startDate": "",
    "endDate": "",
    "openingHours": "Check museum hours",
    "rsvp": "Check source",
    "source": "Smithsonian Institution",
    "eventLink": "https://americanindian.si.edu/",
    "stamp": "Heritage Explorer",
    "description": "Explore Indigenous history, art and culture at a free museum."
  },
  {
    "id": 23,
    "title": "Museum of Chinese in America",
    "shortName": "MOCA",
    "duration": 60,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 10,
    "location": "Museum of Chinese in America, 215 Centre Street, New York, NY 10013",
    "borough": "Manhattan",
    "eventType": "Anytime",
    "startDate": "",
    "endDate": "",
    "openingHours": "Check museum hours",
    "rsvp": "Check source",
    "source": "Museum of Chinese in America",
    "eventLink": "https://www.mocanyc.org/visit/plan-your-visit/",
    "stamp": "Chinatown Story Collector",
    "description": "Discover Chinese American history. Estimated student admission: $10."
  },
  {
    "id": 24,
    "title": "Roosevelt Island Tram",
    "shortName": "Roosevelt Tram",
    "duration": 60,
    "category": "Hidden Gems",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 6,
    "location": "Roosevelt Island Tramway, 59th Street",
    "borough": "Manhattan",
    "eventType": "Anytime",
    "startDate": "",
    "endDate": "",
    "openingHours": "Check tram operating hours",
    "rsvp": "Not required",
    "source": "Roosevelt Island Operating Corporation",
    "eventLink": "https://rioc.ny.gov/",
    "stamp": "Skyline Explorer",
    "description": "Enjoy skyline views from the iconic red tram. Estimated round-trip fare: $6."
  },
  {
    "id": 25,
    "title": "Monday Night Jazz at 11th St. Bar",
    "shortName": "Jazz Night",
    "duration": 60,
    "category": "Music & Shows",
    "solo": true,
    "friends": true,
    "cost": 0,
    "location": "11th St. Bar, 510 East 11th Street, New York, NY 10009",
    "borough": "Manhattan",
    "eventType": "Recurring",
    "startDate": "",
    "endDate": "",
    "openingHours": "Mondays, 8 PM – 11 PM. Check the venue calendar for changes.",
    "rsvp": "No reservation listed for jazz. Check with the venue about seating.",
    "source": "11th St. Bar",
    "eventLink": "https://11thstbar.com/-events",
    "description": "Hear live jazz in the East Village. There is no cover charge; drinks are separate. The suggested visit is one hour within the three-hour show."
  }

];

// Opening days verified against venue schedules. A missing entry means the
// activity's opening days are unknown, even if it has a listed date range.
// Weekdays use 0 for Sunday through 6 for Saturday.
const questSchedules = {
  25: { weekdays: [1] },
  3: {
    daily: true
  },
  5: {
    daily: true,
    source: "Bryant Park",
    link: "https://bryantpark.org/activities/holiday-shops",
    hours: "Weekdays, 11 AM – 8 PM. Weekends, 10 AM – 8 PM. Holiday hours may vary."
  },
  6: {
    daily: true,
    closedDates: ["2026-11-26"],
    source: "Grand Central Terminal",
    link: "https://grandcentralterminal.com/event/2026-holiday-fair/",
    hours: "Monday–Saturday, 10 AM – 7 PM. Sundays, 11 AM – 6 PM. See source for holiday hours."
  },
  11: {
    daily: true,
    hours: "Daily, 11 AM – 6 PM"
  },
  12: {
    weekdays: [0, 6],
    hours: "Saturdays and Sundays, noon – 5 PM"
  },
  13: {
    weekdays: [5],
    closedDates: ["2026-12-25"],
    source: "Whitney Museum",
    link: "https://whitney.org/visit/free-admission/free-friday-nights",
    rsvp: "Free ticket required. Advance booking recommended."
  },
  14: {
    weekdays: [5],
    closedDates: ["2026-12-25", "2027-01-01"],
    source: "The Morgan Library & Museum",
    link: "https://www.themorgan.org/free-friday-evenings",
    rsvp: "Free reservation required."
  },
  15: {
    weekdays: [6],
    source: "The Jewish Museum",
    link: "https://thejewishmuseum.org/visit/",
    hours: "Saturdays, 11 AM – 6 PM"
  },
  16: {
    weekdays: [4],
    closedDates: ["2026-11-26"],
    source: "Museum of the Moving Image",
    link: "https://movingimage.org/visit/",
    hours: "Thursdays, 2 PM – 6 PM"
  },
  17: {
    weekdays: [3],
    source: "Museum of the City of New York",
    link: "https://www.mcny.org/visit",
    hours: "Wednesdays, 10 AM – 9 PM"
  },
  18: {
    dates: ["2026-12-04", "2027-01-08"],
    source: "Japan Society",
    link: "https://japansociety.org/gallery/",
    hours: "On the listed dates, 5 PM – 7 PM"
  },
  19: {
    weekdays: [5],
    closedDates: ["2026-12-25", "2027-01-01"],
    source: "Poster House",
    link: "https://www.posterhouse.org/hours-admission-location/",
    hours: "Fridays, 10 AM – 9 PM"
  },
  20: {
    weekdays: [2, 3, 4, 5],
    closedDates: ["2026-12-25"],
    source: "Brooklyn Botanic Garden",
    link: "https://www.bbg.org/visit/hours",
    hours: "Tuesday–Friday. Check the garden's seasonal hours.",
    priceLabel: "Pay what you wish"
  },
  21: {
    weekdays: [0, 1, 4, 5, 6],
    closedDates: ["2026-11-26"],
    closedMonthDays: ["12-25", "01-01"],
    source: "MoMA PS1",
    link: "https://www.momaps1.org/en/visit",
    hours: "Thursday–Monday, noon – 6 PM. Saturdays open at 10 AM. See source for holiday closures."
  },
  22: {
    daily: true,
    closedMonthDays: ["12-25"],
    source: "Smithsonian National Museum of the American Indian",
    link: "https://americanindian.si.edu/visit/ny",
    hours: "Daily, 10 AM – 5 PM. Closed December 25.",
    rsvp: "No ticket required."
  },
  23: {
    weekdays: [0, 3, 4, 5, 6],
    closedDates: ["2026-11-26"],
    closedMonthDays: ["12-24", "12-25", "01-01"],
    hours: "Wednesday–Saturday, 11 AM – 6 PM. Sunday, 11 AM – 4 PM.",
    rsvp: "Reservations required for groups of 8 or more. See source for individual tickets."
  },
  24: {
    daily: true,
    source: "Roosevelt Island Operating Corporation",
    link: "https://www.rioc.ny.gov/community/transportation/tram",
    hours: "Sunday–Thursday, 6 AM – 2 AM. Friday–Saturday, 6 AM – 3:30 AM. Check for service changes."
  }
};

const newYorkDateFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
});

const questDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC"
});

const boroughLabels = {
  Manhattan: "MAN",
  Brooklyn: "BK",
  Queens: "QNS",
  Bronx: "BX",
  "Staten Island": "SI"
};

const weekdayLabels = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// These references lead to a directory or homepage, so label them accordingly.
const generalQuestSources = [
  "https://www.thecityeditnyc.com/freebies",
  "https://urbanspacemarkets.com/pages/choose-your-market",
  "https://www.newyorkexplained.com/guides/nyc-holiday-markets/",
  "https://www.nyc.gov/site/dcla/resources/free-and-suggested-admission.page"
];

function newYorkDateKey(now = new Date()) {
  const parts = {};
  newYorkDateFormatter.formatToParts(now).forEach(function (part) {
    parts[part.type] = part.value;
  });
  return parts.year + "-" + parts.month + "-" + parts.day;
}

// Once we have the NYC date, UTC keeps calendar math independent of DST
// and of the device's local time zone.
function calendarDate(dateKey) {
  return new Date(dateKey + "T00:00:00Z");
}

function dateKeyAfter(dateKey, days) {
  const date = calendarDate(dateKey);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

function filterDateKeys(when, today = newYorkDateKey()) {
  if (when === "today") return [today];
  if (when === "tomorrow") return [dateKeyAfter(today, 1)];
  if (when !== "weekend") return [];

  const weekday = calendarDate(today).getUTCDay();
  // On Sunday, only show the remaining day of the current weekend.
  if (weekday === 0) return [today];
  const saturday = dateKeyAfter(today, 6 - weekday);
  return [saturday, dateKeyAfter(saturday, 1)];
}

function isQuestOpenOnDate(quest, dateKey) {
  // A limited event needs both bounds, plus known opening days.
  if (quest.eventType === "Limited" && (!quest.startDate || !quest.endDate)) return false;
  if (quest.startDate && dateKey < quest.startDate) return false;
  if (quest.endDate && dateKey > quest.endDate) return false;

  const schedule = questSchedules[quest.id];
  if (!schedule) return false;
  if (schedule.closedDates && schedule.closedDates.includes(dateKey)) return false;
  if (schedule.closedMonthDays && schedule.closedMonthDays.includes(dateKey.slice(5))) return false;
  if (schedule.dates) return schedule.dates.includes(dateKey);
  if (schedule.daily) return true;
  return schedule.weekdays.includes(calendarDate(dateKey).getUTCDay());
}

function questDateLabel(quest, schedule) {
  function formatDate(dateKey) {
    return questDateFormatter.format(calendarDate(dateKey));
  }

  if (schedule && schedule.dates) return schedule.dates.map(formatDate).join(" · ");

  let period = "";
  if (quest.startDate && quest.startDate === quest.endDate) {
    period = formatDate(quest.startDate);
  } else if (quest.startDate && quest.endDate) {
    period = questDateFormatter.formatRange(calendarDate(quest.startDate), calendarDate(quest.endDate));
  } else if (quest.startDate) {
    period = "From " + formatDate(quest.startDate);
  } else if (quest.endDate) {
    period = "Through " + formatDate(quest.endDate);
  }

  if (quest.eventType === "Limited") return period || "Check source";
  if (schedule && schedule.weekdays) {
    const days = schedule.weekdays.map(function (day) {
      return weekdayLabels[day];
    }).join(", ");
    const cycle = quest.eventType === "Recurring" && schedule.weekdays.length === 1 ? "Every " + days : days;
    return period ? cycle + " · " + period : cycle;
  }
  if (schedule && schedule.daily) return period || "Daily · Check hours";
  return period || "Check source for opening days";
}

function questPriceLabel(quest, schedule) {
  if (schedule && schedule.priceLabel) return schedule.priceLabel;
  if (!Number.isFinite(quest.cost)) return "Check source";
  return quest.cost === 0 ? "Free" : "$" + quest.cost;
}

function initQuestDetails() {
  const dialog = document.getElementById("quest-dialog");
  if (!dialog) return null;
  const dialogBorough = document.getElementById("quest-dialog-borough");
  const dialogCategory = document.getElementById("quest-dialog-category");
  const dialogTitle = document.getElementById("quest-dialog-title");
  const dialogDetails = document.getElementById("quest-details");
  const dialogDescription = document.getElementById("quest-dialog-description");
  const dialogSourceName = document.getElementById("quest-source-name");
  const dialogSource = document.getElementById("quest-source-link");
  let detailsTrigger = null;
  let scrollBeforeDetails = 0;
  let startedOnBackdrop = false;
  let currentQuest = null;
  document.getElementById("quest-add-calendar").addEventListener("click", function (event) {
    if (currentQuest) openPlanDialog(currentQuest, null, event.currentTarget);
  });

  function openQuestDetails(id, card) {
    const quest = quests.find(function (item) {
      return item.id === id;
    });
    if (!quest || dialog.open) return;
    const schedule = questSchedules[id];
    currentQuest = quest;
    let hours = (schedule && schedule.hours) || quest.openingHours || "Check source";
    if (!schedule && !/check source/i.test(hours)) hours += " · Check source for opening days";
    const location = [quest.location, quest.borough].filter(Boolean).join(" · ");
    const company = [];
    if (quest.solo) company.push("Solo");
    if (quest.friends) company.push("With friends");

    const boroughCode = boroughLabels[quest.borough] || "";
    dialogBorough.hidden = !boroughCode;
    dialogBorough.dataset.borough = boroughCode;
    dialogBorough.title = quest.borough || "";
    dialogBorough.textContent = boroughCode;
    dialogTitle.textContent = quest.title;
    dialogCategory.textContent = quest.category || "Category not listed";
    dialogCategory.dataset.category = quest.category || "";
    dialogDescription.textContent = quest.description || "Check source";
    dialogDetails.textContent = "";
    const fields = [
      ["Price", questPriceLabel(quest, schedule)],
      ["Date", questDateLabel(quest, schedule)],
      ["Opening hours", hours],
      ["Duration", Number.isFinite(quest.duration) ? "About " + quest.duration + " minutes" : "Check source"],
      ["Location", location || "Check source"],
      ["Going with", company.join(" or ") || "Check source"],
      ["Reservation", (schedule && schedule.rsvp) || quest.rsvp || "Check source"]
    ];
    fields.forEach(function (field) {
      const row = document.createElement("div");
      const label = document.createElement("dt");
      const value = document.createElement("dd");
      label.textContent = field[0];
      value.textContent = field[1];
      if (field[0] === "Price" && field[1] === "Free") value.classList.add("is-free");
      row.appendChild(label);
      row.appendChild(value);
      dialogDetails.appendChild(row);
    });

    const link = (schedule && schedule.link) || quest.eventLink;
    const source = (schedule && schedule.source) || quest.source;
    dialogSourceName.textContent = source || "Check source";
    dialogSource.hidden = !link;
    if (link) {
      dialogSource.textContent = generalQuestSources.includes(link) ? "Check source ↗" : "Event website ↗";
      dialogSource.href = link;
    } else {
      dialogSource.removeAttribute("href");
      if (source) dialogSourceName.textContent += " · Check source";
    }

    detailsTrigger = card;
    scrollBeforeDetails = window.scrollY;
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function isBackdrop(event) {
    const bounds = dialog.getBoundingClientRect();
    return event.target === dialog && (event.clientX < bounds.left ||
      event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom);
  }

  dialog.addEventListener("pointerdown", function (event) {
    startedOnBackdrop = isBackdrop(event);
  });
  dialog.addEventListener("click", function (event) {
    if (startedOnBackdrop && isBackdrop(event)) dialog.close();
    startedOnBackdrop = false;
  });
  dialog.addEventListener("close", function () {
    if (detailsTrigger && detailsTrigger.isConnected) detailsTrigger.focus({ preventScroll: true });
    if (window.scrollY !== scrollBeforeDetails) {
      window.scrollTo({ top: scrollBeforeDetails, behavior: "instant" });
    }
    detailsTrigger = null;
    startedOnBackdrop = false;
  });

  return openQuestDetails;
}

const openQuestDetails = initQuestDetails();

// The results, count and chip states all go through render().
const container = document.getElementById("quest-container");
if (container) {
  const activityCount = document.getElementById("activity-count");
  const emptyMessage = document.getElementById("empty-message");
  const searchInput = document.getElementById("quest-search");
  const soloButton = document.getElementById("solo-filter");
  const freeButton = document.getElementById("free-filter");
  const budgetButton = document.getElementById("budget-filter");
  const allButton = document.getElementById("all-filter");
  const durationButtons = document.querySelectorAll("[data-duration]");
  const moreFilters = document.getElementById("more-filters");
  const moreChoices = moreFilters.querySelectorAll("[data-filter]");
  const categoryButtons = moreFilters.querySelectorAll("[data-category-filter]");


  let searchText = "";
  let maxDuration = null;
  let freeOnly = false;
  let underBudget = false;
  let draftFilters = emptyFilters();
  let appliedFilters = emptyFilters();


  function emptyFilters() {
    return { when: "", borough: "", company: "", categories: [] };
  }

  // The welcome page starts with free activities within the chosen duration.
  const initialTime = new URLSearchParams(window.location.search).get("time");
  durationButtons.forEach(function (button) {
    if (button.dataset.duration === initialTime) {
      maxDuration = Number(initialTime);
      freeOnly = true;
    }
    button.addEventListener("click", function () {
      const duration = Number(button.dataset.duration);
      maxDuration = maxDuration === duration ? null : duration;
      render();
    });
  });

  searchInput.addEventListener("input", function (event) {
    searchText = event.target.value;
    render();
  });

  soloButton.addEventListener("click", function () {
    // Both Solo controls read the same company choice. Quick Solo applies it immediately.
    draftFilters.company = draftFilters.company === "solo" ? "" : "solo";
    appliedFilters.company = draftFilters.company;
    render();
  });
  freeButton.addEventListener("click", function () {
    freeOnly = !freeOnly;
    render();
  });
  budgetButton.addEventListener("click", function () {
    underBudget = !underBudget;
    render();
  });

  moreChoices.forEach(function (button) {
    button.addEventListener("click", function () {
      draftFilters[button.dataset.filter] = button.dataset.value;
      render();
    });
  });
  categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const category = button.dataset.categoryFilter;
      if (draftFilters.categories.includes(category)) {
        draftFilters.categories = draftFilters.categories.filter(function (selected) {
          return selected !== category;
        });
      } else {
        draftFilters.categories.push(category);
      }
      render();
    });
  });

  document.getElementById("apply-filters").addEventListener("click", function () {
    // Copy the selected categories so further edits wait for the next Apply.
    appliedFilters = {
      when: draftFilters.when,
      borough: draftFilters.borough,
      company: draftFilters.company,
      categories: draftFilters.categories.slice()
    };
    moreFilters.open = false;
    moreFilters.querySelector("summary").focus({ preventScroll: true });
    render();
  });

  allButton.addEventListener("click", clearFilters);
  document.getElementById("clear-filters").addEventListener("click", clearFilters);

  function clearFilters() {
    maxDuration = null;
    freeOnly = false;
    underBudget = false;
    draftFilters = emptyFilters();
    appliedFilters = emptyFilters();
    render();
  }

  function matchesSearch(quest) {
    const text = (quest.title + " " + quest.description).toLowerCase();
    return text.includes(searchText.toLowerCase());
  }

  function matchesFilters(quest, dates) {
    if (!matchesSearch(quest)) return false;
    if (maxDuration !== null && quest.duration > maxDuration) return false;
    if (freeOnly && quest.cost !== 0) return false;
    if (underBudget && quest.cost >= 20) return false;
    if (appliedFilters.borough && quest.borough !== appliedFilters.borough) return false;
    if (appliedFilters.company && quest[appliedFilters.company] !== true) return false;
    if (appliedFilters.categories.length && !appliedFilters.categories.includes(quest.category)) return false;
    if (dates.length && !dates.some(function (date) {
      return isQuestOpenOnDate(quest, date);
    })) return false;
    return true;
  }

  function selectChip(button, selected) {
    button.classList.toggle("is-selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  }

  function renderFilterButtons() {
    selectChip(soloButton, draftFilters.company === "solo");
    selectChip(freeButton, freeOnly);
    selectChip(budgetButton, underBudget);
    durationButtons.forEach(function (button) {
      selectChip(button, Number(button.dataset.duration) === maxDuration);
    });
    moreChoices.forEach(function (button) {
      selectChip(button, draftFilters[button.dataset.filter] === button.dataset.value);
    });
    categoryButtons.forEach(function (button) {
      selectChip(button, draftFilters.categories.includes(button.dataset.categoryFilter));
    });
    const hasMoreFilters = draftFilters.when || draftFilters.borough ||
      draftFilters.company || draftFilters.categories.length || appliedFilters.when ||
      appliedFilters.borough || appliedFilters.company || appliedFilters.categories.length;
    selectChip(allButton, !freeOnly && !underBudget && maxDuration === null && !hasMoreFilters);
  }

  function render() {
    container.innerHTML = "";
    const dates = filterDateKeys(appliedFilters.when);
    const visibleQuests = quests.filter(function (quest) {
      return matchesFilters(quest, dates);
    });

    visibleQuests.forEach(function (quest) {
      const schedule = questSchedules[quest.id];
      const card = document.createElement("article");
      card.className = "quest-card";
      card.dataset.questId = quest.id;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-haspopup", "dialog");
      card.setAttribute("aria-label", "View details for " + quest.title);

      const category = document.createElement("span");
      category.className = "category-sticker";
      category.textContent = quest.category;
      category.setAttribute("data-category", quest.category);

      const tags = document.createElement("div");
      tags.className = "quest-tags";
      const boroughCode = boroughLabels[quest.borough];
      if (boroughCode) {
        const borough = document.createElement("span");
        borough.className = "quest-borough";
        borough.dataset.borough = boroughCode;
        borough.title = quest.borough;
        borough.textContent = boroughCode;
        tags.appendChild(borough);
      }
      tags.appendChild(category);

      const date = document.createElement("p");
      date.className = "quest-date";
      date.textContent = questDateLabel(quest, schedule);

      const copy = document.createElement("div");
      copy.className = "quest-text";

      const title = document.createElement("h3");
      title.className = "quest-title";
      title.textContent = quest.title;

      const meta = document.createElement("p");
      meta.className = "quest-meta";
      const duration = document.createElement("span");
      duration.className = "quest-duration";
      duration.textContent = quest.duration + " minutes";
      const price = document.createElement("span");
      price.className = "quest-price";
      price.textContent = questPriceLabel(quest, schedule);
      price.classList.toggle("is-free", price.textContent === "Free");
      meta.append(duration, " · ", price);

      const description = document.createElement("p");
      description.className = "quest-description";
      description.textContent = quest.description;

      copy.appendChild(tags);
      copy.appendChild(date);
      copy.appendChild(title);
      copy.appendChild(meta);
      copy.appendChild(description);
      card.appendChild(copy);
      container.appendChild(card);
    });

    const shown = visibleQuests.length;
    activityCount.textContent = shown + (shown === 1 ? " activity" : " activities");
    emptyMessage.classList.toggle("is-hidden", shown !== 0);
    renderFilterButtons();
  }

  // Listen on the card container so new cards still open the same dialog.
  container.addEventListener("click", function (event) {
    const card = event.target.closest("[data-quest-id]");
    if (card) openQuestDetails(Number(card.dataset.questId), card);
  });
  container.addEventListener("keydown", function (event) {
    const card = event.target.closest("[data-quest-id]");
    if (card && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      openQuestDetails(Number(card.dataset.questId), card);
    }
  });


  function readExploreFilters() {
    return { searchText, maxDuration, freeOnly, underBudget, draftFilters, appliedFilters,
      moreFiltersOpen: moreFilters.open };
  }

  function restoreExploreFilters(filters) {
    if (!filters || !filters.draftFilters || !filters.appliedFilters ||
        !Array.isArray(filters.draftFilters.categories) || !Array.isArray(filters.appliedFilters.categories)) return;
    searchText = filters.searchText;
    maxDuration = filters.maxDuration;
    freeOnly = filters.freeOnly;
    underBudget = filters.underBudget;
    draftFilters = filters.draftFilters;
    appliedFilters = filters.appliedFilters;
    searchInput.value = searchText;
    moreFilters.open = filters.moreFiltersOpen;
    render();
  }

  const returnKey = "nyc-side-quest-calendar-return";
  document.addEventListener("calendar:visit", function () {
    try {
      sessionStorage.setItem(returnKey, JSON.stringify({ url: location.href, filters: readExploreFilters() }));
    } catch { /* The visit still works when browser storage is blocked. */ }
  });

  function consumeCalendarReturn(restore) {
    try {
      const previous = JSON.parse(sessionStorage.getItem(returnKey));
      if (previous && previous.url === location.href) {
        sessionStorage.removeItem(returnKey);
        if (restore) restoreExploreFilters(previous.filters);
      }
    } catch { /* A missing or unreadable snapshot leaves Explore at its defaults. */ }
  }

  render();
  consumeCalendarReturn(true);
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) consumeCalendarReturn(false);
  });

  // Share Explore's applied filters and details with the separate tarot view.
  const surpriseRoom = document.getElementById("surprise-room");
  if (surpriseRoom) {
    initTarot(surpriseRoom, {
      getTodayQuests: function () {
        const today = newYorkDateKey();
        const selectedDates = filterDateKeys(appliedFilters.when, today);
        if (selectedDates.length && !selectedDates.includes(today)) {
          return { conflict: true, eligible: [] };
        }
        const eligible = quests.filter(function (quest) {
          return matchesFilters(quest, [today]);
        });
        return { conflict: false, eligible };
      },
      openQuestDetails,
      questPriceLabel,
      readFilters: readExploreFilters,
      restoreFilters: restoreExploreFilters,
      openPlanDialog: function (quest, plan, trigger) {
        openPlanDialog(quest, plan, trigger);
      }
    });
  }
}
