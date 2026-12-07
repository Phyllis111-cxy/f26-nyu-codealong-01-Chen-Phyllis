// Rider–Waite–Smith major arcana in traditional order. Categories are NYC Side Quest pairings.
const tarotCards = [
  {
    id: "00",
    name: "The Fool",
    image: "assets/tarot/00-the-fool.png",
    meaning: "A fresh start and openness",
    energyMessage: "You have room for a spontaneous first step.",
    opportunityMessage: "Try one small thing you have never tried before.",
    guidanceMessage: "Keep the plan simple enough to change on the way.",
    categories: ["Pop-ups", "Hidden Gems"]
  },
  {
    id: "01",
    name: "The Magician",
    image: "assets/tarot/01-the-magician.png",
    meaning: "Skill and initiative",
    energyMessage: "You already have enough to make a start.",
    opportunityMessage: "Turn an available hour into something you can make or learn.",
    guidanceMessage: "Pick one idea and give it your attention.",
    categories: ["Art & Culture", "Pop-ups"]
  },
  {
    id: "02",
    name: "The High Priestess",
    image: "assets/tarot/02-the-high-priestess.png",
    meaning: "Intuition and quiet attention",
    energyMessage: "A quieter pace may help you notice what interests you.",
    opportunityMessage: "Look for a detail you would usually walk past.",
    guidanceMessage: "Give yourself a minute to observe before deciding.",
    categories: ["Hidden Gems", "Art & Culture"]
  },
  {
    id: "03",
    name: "The Empress",
    image: "assets/tarot/03-the-empress.png",
    meaning: "Creativity and abundance",
    energyMessage: "You may feel most like yourself around color, texture, or greenery.",
    opportunityMessage: "Seek out a place made by people who enjoy their craft.",
    guidanceMessage: "Make time for something you can savor slowly.",
    categories: ["Art & Culture", "Markets & Festivals"]
  },
  {
    id: "04",
    name: "The Emperor",
    image: "assets/tarot/04-the-emperor.png",
    meaning: "Structure and steadiness",
    energyMessage: "A clear plan may make it easier to enjoy your free time.",
    opportunityMessage: "Choose one destination and give the visit a beginning and an end.",
    guidanceMessage: "Set a time limit, then leave a little space for discovery.",
    categories: ["Art & Culture", "Markets & Festivals"]
  },
  {
    id: "05",
    name: "The Hierophant",
    image: "assets/tarot/05-the-hierophant.png",
    meaning: "Tradition and shared learning",
    energyMessage: "You may be in the mood to learn how something came to be.",
    opportunityMessage: "Visit a place that keeps a local story or tradition alive.",
    guidanceMessage: "Read one label or ask one question you genuinely care about.",
    categories: ["Art & Culture", "Hidden Gems"]
  },
  {
    id: "06",
    name: "The Lovers",
    image: "assets/tarot/06-the-lovers.png",
    meaning: "Connection and meaningful choices",
    energyMessage: "Notice which places or people make you feel more present.",
    opportunityMessage: "Choose an outing you would be happy to share with someone.",
    guidanceMessage: "Let what you value decide between two appealing options.",
    categories: ["Markets & Festivals", "Art & Culture", "Music & Shows"]
  },
  {
    id: "07",
    name: "The Chariot",
    image: "assets/tarot/07-the-chariot.png",
    meaning: "Direction and determination",
    energyMessage: "You have momentum for a small adventure with a clear destination.",
    opportunityMessage: "Take a route that carries you somewhere you rarely go.",
    guidanceMessage: "Choose the destination first and keep the rest of the plan light.",
    categories: ["Wellness & Outdoor", "Hidden Gems"]
  },
  {
    id: "08",
    name: "Strength",
    image: "assets/tarot/08-strength.png",
    meaning: "Patience and quiet courage",
    energyMessage: "Steady effort may feel better today than pushing yourself.",
    opportunityMessage: "Try something a little unfamiliar at a pace that feels right.",
    guidanceMessage: "Give yourself credit for showing up, even for a short visit.",
    categories: ["Wellness & Outdoor", "Art & Culture"]
  },
  {
    id: "09",
    name: "The Hermit",
    image: "assets/tarot/09-the-hermit.png",
    meaning: "Solitude and reflection",
    energyMessage: "A little time on your own could feel restorative.",
    opportunityMessage: "Find a corner where you can linger without a schedule.",
    guidanceMessage: "Follow one thing that interests you and leave when you feel ready.",
    categories: ["Art & Culture", "Hidden Gems"]
  },
  {
    id: "10",
    name: "Wheel of Fortune",
    image: "assets/tarot/10-wheel-of-fortune.png",
    meaning: "Change and a turn in perspective",
    energyMessage: "You can leave room for the day to unfold a little differently.",
    opportunityMessage: "Look for a seasonal stop or something that is only here briefly.",
    guidanceMessage: "Keep a backup plan and see what the change makes possible.",
    categories: ["Pop-ups", "Markets & Festivals"]
  },
  {
    id: "11",
    name: "Justice",
    image: "assets/tarot/11-justice.png",
    meaning: "Fairness and thoughtful decisions",
    energyMessage: "You may want a clear reason for where you spend your time.",
    opportunityMessage: "Look for a place that gives you another view of a familiar story.",
    guidanceMessage: "Consider what fits your budget and the time you actually have.",
    categories: ["Art & Culture", "Wellness & Outdoor"]
  },
  {
    id: "12",
    name: "The Hanged Man",
    image: "assets/tarot/12-the-hanged-man.png",
    meaning: "Pause and a new perspective",
    energyMessage: "You do not have to fill every moment today.",
    opportunityMessage: "Revisit a familiar idea through a different neighborhood or viewpoint.",
    guidanceMessage: "Pause long enough to see what you might have missed.",
    categories: ["Art & Culture", "Hidden Gems"]
  },
  {
    id: "13",
    name: "Death",
    image: "assets/tarot/13-death.png",
    meaning: "Transition and renewal",
    energyMessage: "You may be ready to move on from a routine that has run its course.",
    opportunityMessage: "Replace one familiar stop with a different kind of outing.",
    guidanceMessage: "Let a small change be enough for today.",
    categories: ["Pop-ups", "Art & Culture"]
  },
  {
    id: "14",
    name: "Temperance",
    image: "assets/tarot/14-temperance.png",
    meaning: "Balance and moderation",
    energyMessage: "A mix of movement and quiet may suit your energy today.",
    opportunityMessage: "Look for a stop where you can linger or leave on your own terms.",
    guidanceMessage: "Keep the outing short enough that it still feels easy.",
    categories: ["Wellness & Outdoor", "Art & Culture"]
  },
  {
    id: "15",
    name: "The Devil",
    image: "assets/tarot/15-the-devil.png",
    meaning: "Awareness of habits and attachments",
    energyMessage: "You may notice an old habit pulling you toward the usual choice.",
    opportunityMessage: "Trade part of your usual routine for something that holds your attention.",
    guidanceMessage: "Choose deliberately and give yourself permission to change course.",
    categories: ["Art & Culture", "Wellness & Outdoor"]
  },
  {
    id: "16",
    name: "The Tower",
    image: "assets/tarot/16-the-tower.png",
    meaning: "A reset and a fresh perspective",
    energyMessage: "It's okay if a familiar plan no longer feels like the right one.",
    opportunityMessage: "An unexpected view or exhibition can help you rethink the afternoon.",
    guidanceMessage: "Make one flexible choice and leave room for a pleasant detour.",
    categories: ["Hidden Gems", "Art & Culture"]
  },
  {
    id: "17",
    name: "The Star",
    image: "assets/tarot/17-the-star.png",
    meaning: "Hope and restoration",
    energyMessage: "Give yourself permission to look for something quietly uplifting.",
    opportunityMessage: "Find a spot that gives your attention some breathing room.",
    guidanceMessage: "Take one pleasant detail with you when you leave.",
    categories: ["Art & Culture", "Wellness & Outdoor"]
  },
  {
    id: "18",
    name: "The Moon",
    image: "assets/tarot/18-the-moon.png",
    meaning: "Uncertainty and imagination",
    energyMessage: "You can be curious even when you aren't sure what you want yet.",
    opportunityMessage: "Follow a visual detail, story, or view that sparks your imagination.",
    guidanceMessage: "Check practical details, then give yourself room to wander.",
    categories: ["Art & Culture", "Hidden Gems", "Music & Shows"]
  },
  {
    id: "19",
    name: "The Sun",
    image: "assets/tarot/19-the-sun.png",
    meaning: "Joy and clarity",
    energyMessage: "You might enjoy something simple, bright, and easy to share.",
    opportunityMessage: "Go somewhere you can see the city in motion or get outside.",
    guidanceMessage: "Pick the thing that sounds fun and let that be enough.",
    categories: ["Wellness & Outdoor", "Markets & Festivals"]
  },
  {
    id: "20",
    name: "Judgement",
    image: "assets/tarot/20-judgement.png",
    meaning: "Reflection and a renewed sense of purpose",
    energyMessage: "An old interest may be worth picking up again.",
    opportunityMessage: "Choose a stop that reconnects you with something you used to enjoy.",
    guidanceMessage: "Ask yourself what you would like to make time for again.",
    categories: ["Art & Culture", "Hidden Gems"]
  },
  {
    id: "21",
    name: "The World",
    image: "assets/tarot/21-the-world.png",
    meaning: "Completion and integration",
    energyMessage: "Take a moment to appreciate what you have already made time for.",
    opportunityMessage: "Round out your day with a place that brings a few interests together.",
    guidanceMessage: "Finish with enough time to enjoy the feeling of having gone.",
    categories: ["Art & Culture", "Markets & Festivals"]
  }
];

const tarotBack = "assets/tarot/back.png";
const tarotPositions = ["Your Energy", "Your Opportunity", "Your Guidance"];
const tarotThemes = {
  "Pop-ups": ["Make room for the unexpected", "try something outside your usual routine"],
  "Hidden Gems": ["Take a second look", "see a familiar part of the city from a new angle"],
  "Art & Culture": ["See the familiar differently", "follow a detail, story, or idea that catches your attention"],
  "Music & Shows": ["Listen for something new", "hear live music in a neighborhood setting"],
  "Markets & Festivals": ["Find joy in the little things", "browse among makers and seasonal finds at your own pace"],
  "Wellness & Outdoor": ["Find your own pace", "make time to move, slow down, or be outside"]
};

function shuffleTarot(cards, random = Math.random) {
  const deck = cards.slice();
  // At each position, swap in any card that has not already been placed.
  for (let index = deck.length - 1; index > 0; index--) {
    const other = Math.floor(random() * (index + 1));
    const card = deck[index];
    deck[index] = deck[other];
    deck[other] = card;
  }
  return deck;
}

function recommendTarotQuest(eligible, drawnCards, random = Math.random) {
  let bestScore = 0;
  let bestMatches = [];
  eligible.forEach(function (quest) {
    const cards = drawnCards.filter(function (card) {
      return card.categories.includes(quest.category);
    });
    if (cards.length === 0 || cards.length < bestScore) return;
    if (cards.length > bestScore) {
      bestScore = cards.length;
      bestMatches = [];
    }
    bestMatches.push({ quest, cards });
  });
  if (bestMatches.length === 0) return null;
  return bestMatches[Math.floor(random() * bestMatches.length)];
}

function initTarot(room, exploreActions) {
  const explore = document.getElementById("page-explore");
  const entry = document.getElementById("surprise-entry");
  const exploreNav = document.querySelector('[data-route="explore"]');
  const title = document.getElementById("surprise-title");
  const picker = document.getElementById("tarot-picker");
  const deckElement = document.getElementById("tarot-deck");
  const count = document.getElementById("tarot-count");
  const spread = document.getElementById("tarot-spread");
  const reveal = document.getElementById("tarot-reveal");
  const revealing = document.getElementById("tarot-revealing");
  const results = document.getElementById("tarot-results");
  const questCard = document.getElementById("tarot-quest");
  const noMatch = document.getElementById("tarot-no-match");
  const details = document.getElementById("tarot-details");

  let deck = [];
  let drawnCards = [];
  let phase = "choose";
  let timers = [];
  let recommendation = null;
  let recommendationRoll = null;
  let exploreScroll = 0;
  const surpriseHash = "#surprise";
  const drawKey = "nyc-side-quest-draw-v1:" + window.location.pathname;
  let exploreHash = window.location.hash === surpriseHash ? "" : window.location.hash;

  function cardImage(source, alt) {
    const image = document.createElement("img");
    image.src = source;
    image.alt = alt;
    image.width = 300;
    image.height = 527;
    return image;
  }

  function renderFan() {
    deckElement.textContent = "";
    deck.forEach(function (card, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tarot-card-choice";
      button.setAttribute("aria-label", "Choose card " + (index + 1));
      const fanOffset = index - 10.5;
      const rowOffset = index % 11 - 5;
      button.style.setProperty("--wide-tilt", fanOffset * 1.05 + "deg");
      button.style.setProperty("--wide-drop", Math.abs(fanOffset) ** 2 * 0.25 + "px");
      button.style.setProperty("--small-tilt", rowOffset * 2 + "deg");
      button.style.setProperty("--small-drop", rowOffset ** 2 * 0.62 + "px");
      button.appendChild(cardImage(tarotBack, ""));
      button.addEventListener("click", function () {
        chooseCard(card, button, index);
      });
      deckElement.appendChild(button);
    });
  }

  function renderSpread() {
    spread.textContent = "";
    tarotPositions.forEach(function (position) {
      const item = document.createElement("li");
      item.className = "tarot-slot";

      const label = document.createElement("h2");
      label.className = "tarot-position";
      label.tabIndex = -1;
      label.textContent = position;

      const frame = document.createElement("div");
      frame.className = "tarot-slot-frame";
      frame.setAttribute("aria-hidden", "true");
      frame.textContent = spread.children.length + 1;

      const reading = document.createElement("div");
      reading.className = "tarot-card-reading";
      reading.hidden = true;

      item.appendChild(label);
      item.appendChild(frame);
      item.appendChild(reading);
      spread.appendChild(item);
    });
  }

  function renderSelection() {
    count.textContent = drawnCards.length + "/3 selected";
    const full = drawnCards.length === tarotPositions.length;
    reveal.disabled = !full;
    deckElement.querySelectorAll("button").forEach(function (button) {
      button.disabled = full || button.classList.contains("is-picked");
    });
  }

  function saveDraw() {
    const state = {
      deck: deck.map(function (card) { return card.id; }),
      picks: drawnCards.map(function (card) { return card.id; }),
      phase,
      recommendationRoll,
      exploreHash,
      exploreScroll,
      filters: exploreActions.readFilters()
    };
    try {
      // Keep this draw in the current tab so Live Server can reload safely.
      window.sessionStorage.setItem(drawKey, JSON.stringify(state));
    } catch {
      // The draw still works on the page when browser storage is disabled.
    }
  }

  function restoreDraw() {
    let state;
    try {
      state = JSON.parse(window.sessionStorage.getItem(drawKey));
    } catch {
      return false;
    }
    if (!state || !Array.isArray(state.deck) || !Array.isArray(state.picks) ||
        state.deck.length !== tarotCards.length || state.picks.length > tarotPositions.length ||
        new Set(state.deck).size !== state.deck.length || new Set(state.picks).size !== state.picks.length ||
        !state.picks.every(function (id) { return state.deck.includes(id); })) return false;

    const savedDeck = state.deck.map(function (id) {
      return tarotCards.find(function (card) { return card.id === id; });
    });
    if (savedDeck.some(function (card) { return !card; })) return false;

    exploreActions.restoreFilters(state.filters);
    exploreHash = state.exploreHash || "";
    exploreScroll = state.exploreScroll || 0;
    recommendationRoll = state.recommendationRoll;
    deck = savedDeck;
    drawnCards = state.picks.map(function (id) {
      return deck.find(function (card) { return card.id === id; });
    });
    renderFan();
    renderSpread();
    drawnCards.forEach(function (card, index) {
      const frame = spread.children[index].querySelector(".tarot-slot-frame");
      placeCardBack(frame);
      deckElement.children[deck.indexOf(card)].classList.add("is-picked");
    });
    renderSelection();

    if (drawnCards.length === tarotPositions.length && ["reveal", "result"].includes(state.phase)) {
      picker.hidden = true;
      reveal.hidden = true;
      room.classList.add("is-revealing");
      drawnCards.forEach(turnCard);
      renderResult();
    }
    return true;
  }

  function resetDraw() {
    timers.forEach(function (timer) { clearTimeout(timer); });
    timers = [];
    deck = shuffleTarot(tarotCards);
    drawnCards = [];
    recommendation = null;
    recommendationRoll = null;
    phase = "choose";
    room.classList.remove("is-revealing");
    picker.hidden = false;
    results.hidden = true;
    revealing.hidden = true;
    reveal.hidden = false;
    renderFan();
    renderSpread();
    renderSelection();
    saveDraw();
  }

  function chooseCard(card, button, index) {
    if (phase !== "choose" || drawnCards.length === tarotPositions.length || drawnCards.includes(card)) return;

    const start = button.getBoundingClientRect();
    const item = spread.children[drawnCards.length];
    const frame = item.querySelector(".tarot-slot-frame");
    const end = frame.getBoundingClientRect();
    drawnCards.push(card);
    saveDraw();

    // Fly the selected back from its fan position to its place in the spread.
    frame.style.setProperty("--from-x", start.left - end.left + "px");
    frame.style.setProperty("--from-y", start.top - end.top + "px");
    frame.style.setProperty("--from-scale", start.width / end.width);
    placeCardBack(frame);
    button.classList.add("is-picked");
    renderSelection();
    if (drawnCards.length === tarotPositions.length) {
      reveal.focus({ preventScroll: true });
      reveal.scrollIntoView({ block: "nearest", behavior: "instant" });
      return;
    }

    // Keep keyboard focus nearby even though the chosen button has disappeared.
    const choices = Array.from(deckElement.children);
    const next = choices.slice(index + 1).concat(choices.slice(0, index)).find(function (choice) {
      return !choice.disabled;
    });
    next.focus({ preventScroll: true });
  }

  function placeCardBack(frame) {
    const flip = document.createElement("div");
    flip.className = "tarot-flip";
    const back = cardImage(tarotBack, "");
    back.className = "tarot-back-face";
    flip.appendChild(back);
    frame.textContent = "";
    frame.appendChild(flip);
    frame.classList.add("is-dealt");
  }

  function loadCardFront(card, flip) {
    const status = document.createElement("span");
    status.className = "tarot-image-status";
    status.setAttribute("role", "status");
    status.textContent = "Loading card art…";

    const front = cardImage(card.image, card.name + ", Rider–Waite–Smith tarot card");
    front.className = "tarot-front-face";
    front.hidden = true;
    flip.appendChild(status);
    flip.appendChild(front);

    function showImage() {
      status.hidden = true;
      front.hidden = false;
    }

    front.decode().then(showImage, function () {
      if (!front.isConnected) return;
      // A local file can be temporarily unavailable while it syncs.
      front.src = card.image + "?retry=" + Date.now();
      front.decode().then(showImage, function () {
        status.textContent = "Card art unavailable";
      });
    });
  }

  function turnCard(card, index) {
    const item = spread.children[index];
    const frame = item.querySelector(".tarot-slot-frame");
    const flip = frame.querySelector(".tarot-flip");
    const reading = item.querySelector(".tarot-card-reading");
    loadCardFront(card, flip);
    frame.removeAttribute("aria-hidden");

    const name = document.createElement("h3");
    name.textContent = card.name;
    const meaning = document.createElement("p");
    meaning.className = "tarot-meaning";
    meaning.textContent = card.meaning;
    const message = document.createElement("p");
    const messages = [card.energyMessage, card.opportunityMessage, card.guidanceMessage];
    message.textContent = messages[index];
    reading.appendChild(name);
    reading.appendChild(meaning);
    reading.appendChild(message);
    reading.hidden = false;
    flip.classList.add("is-face-up");
  }

  function renderResult() {
    const energy = drawnCards[0].meaning.toLowerCase();
    const opportunity = drawnCards[1].meaning.toLowerCase();
    const guidance = drawnCards[2].meaning.toLowerCase();
    document.getElementById("tarot-message").textContent =
      "Notice where " + energy + " might fit into your day. Make room for " + opportunity +
      ", then let " + guidance + " guide one small choice about where to go.";
    document.getElementById("tarot-theme").textContent = tarotThemes[drawnCards[2].categories[0]][0];

    const context = exploreActions.getTodayQuests();
    if (!Number.isFinite(recommendationRoll)) recommendationRoll = Math.random();
    recommendation = recommendTarotQuest(context.eligible, drawnCards, function () {
      return recommendationRoll;
    });
    questCard.hidden = !recommendation;
    noMatch.hidden = Boolean(recommendation);
    if (recommendation) {
      const quest = recommendation.quest;
      const category = document.getElementById("tarot-quest-category");
      category.textContent = quest.category;
      category.dataset.category = quest.category;
      document.getElementById("tarot-quest-title").textContent = quest.title;
      const schedule = questSchedules[quest.id];
      const price = exploreActions.questPriceLabel(quest, schedule);
      document.getElementById("tarot-quest-meta").textContent = quest.duration + " minutes · " + price;
      document.getElementById("tarot-quest-description").textContent = quest.description;
      const reasons = recommendation.cards.map(function (card) {
        return card.name + " (" + card.meaning.toLowerCase() + ")";
      });
      document.getElementById("tarot-why").textContent =
        "Your spread includes " + reasons.join(" and ") + ". " +
        (reasons.length === 1 ? "We paired this card" : "We paired these cards") +
        " with " + quest.category + ". This quest gives you a chance to " +
        tarotThemes[quest.category][1] + ".";
    } else {
      document.getElementById("tarot-no-match-note").textContent = context.conflict
        ? "Your Explore date filter excludes today in New York. Choose Today or Anytime to look for a quest today."
        : "None of the quests with known opening days today match both your spread and your Explore filters.";
    }

    phase = "result";
    saveDraw();
    revealing.hidden = true;
    results.hidden = false;
    spread.querySelector(".tarot-position").focus({ preventScroll: true });
  }

  deckElement.addEventListener("keydown", function (event) {
    const button = event.target.closest(".tarot-card-choice");
    if (!button || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    if (!event.repeat) button.click();
  });

  reveal.addEventListener("click", function () {
    if (phase !== "choose" || drawnCards.length !== tarotPositions.length) return;

    phase = "reveal";
    saveDraw();
    room.classList.add("is-revealing");
    picker.hidden = true;
    reveal.hidden = true;
    reveal.disabled = true;
    revealing.hidden = false;
    revealing.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      drawnCards.forEach(turnCard);
      renderResult();
      return;
    }
    drawnCards.forEach(function (card, index) {
      timers.push(setTimeout(function () { turnCard(card, index); }, index * 420));
    });
    timers.push(setTimeout(renderResult, drawnCards.length * 420));
  });

  // Keep the active view in the URL so a browser or Live Server reload restores it.
  function replaceViewHash(hash) {
    const address = new URL(window.location.href);
    address.hash = hash;
    window.history.replaceState(window.history.state, "", address);
  }

  function goToExplore(adjustFilters) {
    replaceViewHash(exploreHash);
    try {
      window.sessionStorage.removeItem(drawKey);
    } catch {
      // The view still closes when browser storage is disabled.
    }
    timers.forEach(function (timer) { clearTimeout(timer); });
    timers = [];
    room.hidden = true;
    explore.hidden = false;
    if (adjustFilters) {
      const filters = document.getElementById("more-filters");
      filters.open = true;
      filters.querySelector("summary").focus();
    } else {
      entry.focus({ preventScroll: true });
      window.scrollTo({ top: exploreScroll, behavior: "instant" });
    }
  }

  function openSurprise(restore) {
    exploreScroll = window.scrollY;
    explore.hidden = true;
    room.hidden = false;
    if (!restore || !restoreDraw()) resetDraw();
    if (phase === "choose") title.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  entry.addEventListener("click", function () {
    exploreHash = window.location.hash;
    replaceViewHash(surpriseHash);
    openSurprise();
  });
  document.getElementById("surprise-back").addEventListener("click", function () {
    goToExplore(false);
  });
  exploreNav.addEventListener("click", function (event) {
    if (room.hidden || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goToExplore(false);
  });
  document.getElementById("tarot-adjust").addEventListener("click", function () {
    goToExplore(true);
  });
  document.getElementById("tarot-again").addEventListener("click", function () {
    resetDraw();
    title.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  details.addEventListener("click", function () {
    if (recommendation) exploreActions.openQuestDetails(recommendation.quest.id, details);
  });

  document.getElementById("tarot-add-calendar").addEventListener("click", function (event) {
    if (recommendation) exploreActions.openPlanDialog(recommendation.quest, null, event.currentTarget);
  });

  if (window.location.hash === surpriseHash) openSurprise(true);
}
