// ASSIGNMENT 6: store project content in an array of objects.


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
  

const quests = [
  {
    "title": "Roosevelt Island Tram",
    "duration": 60,
    "category": "Scenic",
    "solo": true, 
    "cost": 3,
    "description": "See the city from above on the iconic red tram."
  },
  {
    "title": "Explore DUMBO",
    "duration": 120,
    "category": "Photography",
    "solo": true,
    "cost": 0,
    "description": "Walk beneath the Manhattan Bridge and discover picture-perfect streets."
  },
  {
    "title": "Central Park Picnic",
    "duration": 120,
    "category": "Relaxing",
    "solo": false,
    "cost": 15,
    "description": "Bring a snack and take a breather in the park."
  },
  {
    "title": "Chinatown Food Hunt",
    "duration": 120,
    "category": "Food",
    "solo": true,
    "cost": 25,
    "description": "Find dumplings, bakeries, and bright streets in Chinatown."
  },
  {
    "title": "West Village Walk",
    "duration": 60,
    "category": "Exploration",
    "solo": true,
    "cost": 0,
    "description": "Wander past brownstones, little shops, and leafy corners."
  },
  {
    "title": "Brooklyn Bridge Stroll",
    "duration": 180,
    "category": "Outdoor",
    "solo": true,
    "cost": 0,

    "description": "Cross the bridge for skyline views and a mini adventure."
  }
];
// Draw the starting page from selectedFilters.
render();
} // End Explore-only code.
