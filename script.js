// ASSIGNMENT 6: store project content in an array of objects.

const quests = [

  // LIMITED-TIME EVENTS


  {
    "id": 1,
    "title": "UGG Holiday Card Station",
    "duration": 30,
    "category": "Pop-ups",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "UGG Fifth Avenue",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-12-04",
    "endDate": "2026-12-24",
    "openingHours": "10 AM - 7 PM",
    "rsvp": "Check source",
    "source": "Hey Free NYC",
    "eventLink": "https://heyfreenyc.com/events/free-holiday-card-station-ugg-nyc-2026",
    "stamp": "Holiday Card Maker",
    "description": "Make a free holiday card at the UGG store."
  },
  {
    "id": 2,
    "title": "Wells Fargo Holiday Carousel",
    "duration": 30,
    "category": "Pop-ups",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Hudson Yards Public Square",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-12-03",
    "endDate": "2026-12-30",
    "openingHours": "Check source",
    "rsvp": "Check source",
    "source": "Hey Free NYC",
    "eventLink": "https://heyfreenyc.com/events/free-holiday-carousel-rides",
    "stamp": "Carousel Rider",
    "description": "Enjoy a free carousel ride at Hudson Yards."
  },
  {
    "id": 3,
    "title": "Melixir x TESO Life Holiday Pop-up",
    "duration": 30,
    "category": "Pop-ups",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "TESO Life - check event listing",
    "borough": "",
    "eventType": "Limited",
    "startDate": "2026-12-01",
    "endDate": "2026-12-28",
    "openingHours": "Check source",
    "rsvp": "Check source",
    "source": "The City Edit",
    "eventLink": "https://www.thecityeditnyc.com/freebies",
    "stamp": "Beauty Explorer",
    "description": "Discover a seasonal skincare brand pop-up."
  },
  {
    "id": 4,
    "title": "Union Square Holiday Market",
    "duration": 60,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Union Square Park",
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
    "duration": 60,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Bryant Park",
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
    "duration": 60,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Columbus Circle",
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
    "duration": 45,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Herald Square",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-12-03",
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
    "source": "The City Edit",
    "eventLink": "https://www.thecityeditnyc.com/freebies",
    "stamp": "City Lights Collector",
    "description": "Discover festive lights and holiday decorations."
  },
  {
    "id": 10,
    "title": "Welcome to Chinatown Holiday Market",
    "duration": 60,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Medium",
    "cost": 0,
    "location": "Chinatown - check event listing",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-11-20",
    "endDate": "2026-12-24",
    "openingHours": "Check source",
    "rsvp": "Check source",
    "source": "The City Edit",
    "eventLink": "https://www.thecityeditnyc.com/freebies",
    "stamp": "Chinatown Holiday Hunter",
    "description": "Discover local makers and small businesses in Chinatown."
  },
  {
    "id": 11,
    "title": "FAD Holiday Pop-up at DUMBO",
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
    "source": "The City Edit",
    "eventLink": "https://www.thecityeditnyc.com/freebies",
    "stamp": "Brooklyn Maker Hunter",
    "description": "Browse creative goods from independent makers."
  },
  {
    "id": 12,
    "title": "Holidays at Bella Abzug Park",
    "duration": 30,
    "category": "Markets & Festivals",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 0,
    "location": "Bella Abzug Park",
    "borough": "Manhattan",
    "eventType": "Limited",
    "startDate": "2026-11-28",
    "endDate": "2026-12-13",
    "openingHours": "Selected dates - check source",
    "rsvp": "Check source",
    "source": "The City Edit",
    "eventLink": "https://www.thecityeditnyc.com/freebies",
    "stamp": "Holiday Park Explorer",
    "description": "Enjoy seasonal activities in a neighborhood park."
  },

  // RECURRING EVENTS

  {
    "id": 13,
    "title": "Whitney Free Friday Nights",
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
    "duration": 60,
    "category": "Art & Culture",
    "solo": true,
    "friends": true,
    "energy": "Low",
    "cost": 10,
    "location": "215 Centre Street",
    "borough": "Manhattan",
    "eventType": "Anytime",
    "startDate": "",
    "endDate": "",
    "openingHours": "Check museum hours",
    "rsvp": "Check source",
    "source": "Museum of Chinese in America",
    "eventLink": "https://www.mocanyc.org/",
    "stamp": "Chinatown Story Collector",
    "description": "Discover Chinese American history. Estimated student admission: $10."
  },
  {
    "id": 24,
    "title": "Roosevelt Island Tram",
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
  }

];

// Remember which filters the user selected
let selectedFilters = [];

let searchText = "";

const soloButton = document.getElementById("solo-filter");
const freeButton = document.getElementById("free-filter");
// Find the Quest card container. It exists on Explore, but not on the home page.
const container = document.getElementById("quest-container");
// Run filter interactions only on the Explore page.
if (container) {
// Find the count and the remaining filter buttons.
const activityCount = document.getElementById("activity-count");
const emptyMessage = document.getElementById("empty-message");
const durationButtons = document.querySelectorAll("[data-duration]");
const initialTime = new URLSearchParams(window.location.search).get("time");
let maxDuration = null;

// Start with free activities that fit the available time picked on the welcome page.
durationButtons.forEach(function (button) {
  if (button.dataset.duration === initialTime) {
    maxDuration = Number(button.dataset.duration);
    selectedFilters.push("free");
  }
});
const budgetButton = document.getElementById("budget-filter");
const allButton = document.getElementById("all-filter");
// Week 10: Read what the user types in the activity search box.
const searchInput = document.getElementById("quest-search");

searchInput.addEventListener("input", function(event) {
  searchText = event.target.value;
render();
});

soloButton.addEventListener("click", function() {
  // Check if Solo is already selected.
  if (selectedFilters.includes ("solo")){
    // Remove Solo but keep other filters.
  selectedFilters = selectedFilters.filter(function(item) {
  return item !== "solo";
  });
  } else {
    // Add Solo without removing other filters.
    selectedFilters.push("solo");
  }
     // Redraw the cards, count, and selected buttons from the new state.
  render();
  }); //End click event.


  // Change the Free filter when clicked.
  freeButton.addEventListener("click", function() {
    // Check if Free is already selected.
  if (selectedFilters.includes("free")) {
    // Remove Free but keep other filters.
    selectedFilters = selectedFilters.filter(function(item) {
      return item !== "free";
    });
  } else {
    // Add Free without removing other filters.
    selectedFilters.push("free");
  }

  // Redraw the cards, count, and selected buttons from the new state.
  render();
});

// Only one maximum duration can apply at a time.
durationButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const duration = Number(button.dataset.duration);
    maxDuration = maxDuration === duration ? null : duration;
    render();
  });
});

// Toggle the under-$20 filter.
budgetButton.addEventListener("click", function () {
  if (selectedFilters.includes("budget")) {
    selectedFilters = selectedFilters.filter(function (item) {
      return item !== "budget";
    });
  } else {
    selectedFilters.push("budget");
  }
  render();
});

// Clear all filters.
allButton.addEventListener("click", function () {
  selectedFilters = [];
  maxDuration = null;
  render();
});

// Does this Quest's title or description contain the search text? Returns true or false.
function matchesSearch(quest) {
  const text = (quest.title + " " + quest.description).toLowerCase();
  return text.includes(searchText.toLowerCase());
}
// render: draws Quest cards, the count, and selected buttons from selectedFilters.
function render() {
  // Clear the old cards so they are not added twice.
  container.innerHTML = "";
  let shown = 0;

  // Go through the Assignment 6 Quest array.
  quests.forEach(function (quest) {
    let matches = true;

    // Check each selected filter against this Quest.
    if (selectedFilters.includes("solo") && quest.solo === false) {
      matches = false;
    }
    if (selectedFilters.includes("free") && quest.cost !== 0) {
      matches = false;
    }
    if (maxDuration !== null && quest.duration > maxDuration) {
      matches = false;
    }
    if (selectedFilters.includes("budget") && quest.cost >= 20) {
      matches = false;
    }
    // Hide this Quest if it does not match the search text.
    if (matchesSearch(quest) === false) {
    matches = false;
    }
    // Build a card only when this Quest matches all selected filters.
    if (matches === true) {
      const card = document.createElement("article");
      card.className = "quest-card";

      const category = document.createElement("span");
      category.className = "category-sticker";
      category.textContent = quest.category;
      // Give each category its own style.
      category.setAttribute("data-category", quest.category);

      const copy = document.createElement("div");
      copy.className = "quest-text";

      const title = document.createElement("h3");
      title.className = "quest-title";
      title.textContent = quest.title;

      const duration = document.createElement("p");
      duration.className = "quest-meta";
      const price = quest.cost === 0 ? "Free" : "$" + quest.cost;
      duration.textContent = quest.duration + " minutes · " + price;

      const description = document.createElement("p");
      description.className = "quest-description";
      description.textContent = quest.description;

      copy.appendChild(category);
      copy.appendChild(title);
      copy.appendChild(duration);
      copy.appendChild(description);
      card.appendChild(copy);
      container.appendChild(card);

      shown = shown + 1;
    }
  });

  // Update the count from the cards added above.
  activityCount.textContent = shown + (shown === 1 ? " activity" : " activities");

  // Show a message when no Quest matches the selected filters.
  if (shown === 0) {
    emptyMessage.classList.remove("is-hidden");
  } else {
    emptyMessage.classList.add("is-hidden");
  }

  // Update button styles from selectedFilters.
  if (selectedFilters.includes("solo")) {
    soloButton.classList.add("is-selected");
  } else {
    soloButton.classList.remove("is-selected");
  }

  if (selectedFilters.includes("free")) {
    freeButton.classList.add("is-selected");
  } else {
    freeButton.classList.remove("is-selected");
  }

  durationButtons.forEach(function (button) {
    const isSelected = Number(button.dataset.duration) === maxDuration;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  if (selectedFilters.includes("budget")) {
    budgetButton.classList.add("is-selected");
  } else {
    budgetButton.classList.remove("is-selected");
  }

  soloButton.setAttribute("aria-pressed", String(selectedFilters.includes("solo")));
  freeButton.setAttribute("aria-pressed", String(selectedFilters.includes("free")));
  budgetButton.setAttribute("aria-pressed", String(selectedFilters.includes("budget")));
  if (selectedFilters.length === 0 && maxDuration === null) {
    allButton.classList.add("is-selected");
  } else {
    allButton.classList.remove("is-selected");
  }
}
  


// Draw the starting page from selectedFilters.
render();
} // End Explore-only code.
