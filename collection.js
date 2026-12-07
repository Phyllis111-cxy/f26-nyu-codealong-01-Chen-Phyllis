const stickerArt = {
  1: { image: "assets/stickers/ugg-popup.png", width: 49, ratio: 341 / 512 },
  13: { image: "assets/stickers/whitney-museum.png", width: 58, ratio: 270 / 512 },
  4: { image: "assets/stickers/holiday-market.png", width: 46, ratio: 482 / 512 },
  25: { image: "assets/stickers/jazz-night.png", width: 43, ratio: 468 / 512 }
};

const memoryMonthFormat = new Intl.DateTimeFormat("en-US", {
  month: "long", timeZone: "UTC"
});

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function stickerBounds(layout, art) {
  const width = art.width * layout.scale;
  const height = width * art.ratio;
  const angle = Math.abs(layout.rotation) * Math.PI / 180;
  // The rotated rectangle needs more space than the original image.
  const xRadius = (width * Math.cos(angle) + height * Math.sin(angle)) / 2;
  const yRadius = (width * Math.sin(angle) + height * Math.cos(angle)) / 2;
  return {
    left: layout.x - xRadius, right: layout.x + xRadius,
    top: layout.y - yRadius, bottom: layout.y + yRadius
  };
}

function canPlaceSticker(candidate, previous) {
  const a = candidate.bounds;
  const b = previous.bounds;
  function coversCenter(rect, center) {
    const gap = 3;
    return rect.left - gap < center.x && rect.right + gap > center.x &&
      rect.top - gap < center.y && rect.bottom + gap > center.y;
  }
  if (coversCenter(a, previous.layout) || coversCenter(b, candidate.layout)) return false;

  return stickerOverlap(a, b) <= 0.30;
}

function stickerOverlap(a, b) {
  const width = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
  const height = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
  const smallerArea = Math.min((a.right - a.left) * (a.bottom - a.top), (b.right - b.left) * (b.bottom - b.top));
  return width * height / smallerArea;
}

function createStickerLayout(month, art, placed) {
  const rotation = Math.round(randomBetween(-18, 18));
  const scale = Math.round(randomBetween(85, 115)) / 100;
  const size = stickerBounds({ x: 0, y: 0, rotation, scale }, art);
  const edge = 5;
  let bottom = size.bottom + edge;
  let zIndex = 1;
  placed.forEach(function (item) {
    bottom = Math.max(bottom, item.bounds.bottom);
    zIndex = Math.max(zIndex, item.layout.zIndex + 1);
  });

  const firstY = size.bottom + edge;
  const lastY = placed.length ? Math.max(firstY, bottom + size.bottom * 0.65) : firstY + 4;
  let clearPosition;
  // Try earlier positions first and prefer a touch of overlap. If the board
  // is full at those positions, keep the other stickers where they are.
  for (let attempt = 0; attempt < 60; attempt++) {
    const layout = {
      month, rotation, scale, zIndex,
      x: randomBetween(size.right + edge, 100 - size.right - edge),
      y: randomBetween(firstY, lastY)
    };
    const bounds = stickerBounds(layout, art);
    if (placed.every(function (item) { return canPlaceSticker({ layout, bounds }, item); })) {
      const overlaps = placed.some(function (item) {
        return stickerOverlap(bounds, item.bounds) >= 0.10;
      });
      if (!placed.length || overlaps) return layout;
      if (!clearPosition) clearPosition = layout;
    }
  }
  return clearPosition || {
    month, rotation, scale, zIndex,
    x: randomBetween(size.right + edge, 100 - size.right - edge),
    y: bottom + size.bottom + edge
  };
}

function hasStickerLayout(layout, month, art) {
  if (!layout || layout.month !== month || !Number.isFinite(layout.x) ||
      !Number.isFinite(layout.y) || !Number.isFinite(layout.rotation) ||
      Math.abs(layout.rotation) > 18 || !Number.isFinite(layout.scale) ||
      layout.scale < 0.85 || layout.scale > 1.15 ||
      !Number.isSafeInteger(layout.zIndex) || layout.zIndex < 1) return false;
  const bounds = stickerBounds(layout, art);
  return bounds.left >= 0 && bounds.right <= 100 && bounds.top >= 0;
}

function prepareMemoryMonths(plans, completed) {
  const months = {};
  const changes = [];
  let lastNumber = 0;
  plans.forEach(function (plan) {
    if (Number.isSafeInteger(plan.memoryNumber) && plan.memoryNumber > lastNumber) {
      lastNumber = plan.memoryNumber;
    }
  });
  completed.forEach(function (plan) {
    const art = stickerArt[plan.questId];
    if (!art) return;
    const month = plan.completedDate.slice(0, 7);
    if (!months[month]) months[month] = { placed: [], pending: [] };
    const memory = { plan, art };
    if (hasStickerLayout(plan.stickerLayout, month, art)) {
      memory.layout = plan.stickerLayout;
      memory.bounds = stickerBounds(memory.layout, art);
      months[month].placed.push(memory);
    } else {
      months[month].pending.push(memory);
    }
  });
  Object.entries(months).forEach(function ([month, group]) {
    group.pending.forEach(function (memory) {
      memory.layout = createStickerLayout(month, memory.art, group.placed);
      memory.bounds = stickerBounds(memory.layout, memory.art);
      group.placed.push(memory);
    });
    group.placed.forEach(function (memory) {
      const plan = memory.plan;
      const hasNumber = Number.isSafeInteger(plan.memoryNumber) && plan.memoryNumber > 0;
      if (hasNumber && plan.stickerLayout === memory.layout) return;
      if (!hasNumber) plan.memoryNumber = ++lastNumber;
      plan.stickerLayout = memory.layout;
      changes.push(plan);
    });
  });
  return { months, changes };
}

function saveMemoryLayouts(changes) {
  if (!changes.length) return;
  // Keep Calendar as the source of truth. Only patch the sticker fields,
  // including when the saved array still contains older record shapes.
  try {
    const saved = JSON.parse(localStorage.getItem(plansKey));
    if (!Array.isArray(saved)) return;
    const updated = saved.map(function (record) {
      if (!record || record.completed !== true) return record;
      const match = changes.find(function (plan) {
        return plan.id === record.id && plan.questId === record.questId && plan.completedDate === record.completedDate;
      });
      if (!match) return record;
      return { ...record, stickerLayout: match.stickerLayout, memoryNumber: match.memoryNumber };
    });
    savePlans(updated);
  } catch {
    // The wall still works for this visit when browser storage is unavailable.
  }
}

function initCollection() {
  const monthList = document.getElementById("memory-months");
  if (!monthList) return;
  const empty = document.getElementById("memory-empty");
  const details = document.getElementById("memory-details");
  const nav = document.querySelector(".bottom-bar");
  const close = details.querySelector("button");
  let activeSticker = null;

  function positionDetails() {
    if (!activeSticker) return;
    const sticker = activeSticker.getBoundingClientRect();
    const panel = details.getBoundingClientRect();
    const gap = 8;
    const bottom = nav.getBoundingClientRect().top - gap;
    const preferredTop = sticker.bottom + gap + panel.height <= bottom
      ? sticker.bottom + gap : sticker.top - panel.height - gap;
    const preferredLeft = sticker.left + (sticker.width - panel.width) / 2;
    details.style.top = Math.max(gap, Math.min(preferredTop, bottom - panel.height)) + "px";
    details.style.left = Math.max(gap, Math.min(preferredLeft, window.innerWidth - panel.width - gap)) + "px";
  }

  function closeMemoryDetails(restoreFocus) {
    if (!activeSticker) return;
    const sticker = activeSticker;
    activeSticker = null;
    sticker.setAttribute("aria-expanded", "false");
    details.hidden = true;
    if (restoreFocus) sticker.focus({ preventScroll: true });
  }

  function showMemoryDetails(sticker, plan, quest) {
    closeMemoryDetails(false);
    activeSticker = sticker;
    sticker.setAttribute("aria-expanded", "true");
    document.getElementById("memory-number").textContent =
      "MEMORY NO. " + String(plan.memoryNumber).padStart(2, "0");
    document.getElementById("memory-title").textContent = quest.title;
    const date = plan.completedDate.split("-");
    const rows = [["DATE", date[1] + "." + date[2] + "." + date[0]]];
    if (validPlanTime(plan.completedTime)) rows.push(["TIME", displayPlanTime(plan.completedTime)]);
    else if (validPlanTime(plan.time)) rows.push(["PLANNED TIME", displayPlanTime(plan.time)]);
    const place = quest.borough || quest.location;
    if (place) rows.push(["PLACE", place]);

    const fields = document.getElementById("memory-fields");
    fields.replaceChildren();
    rows.forEach(function ([label, value]) {
      const row = document.createElement("div");
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      description.textContent = value;
      row.append(term, description);
      fields.appendChild(row);
    });
    details.hidden = false;
    positionDetails();
    close.focus({ preventScroll: true });
  }

  function renderSticker(board, memory, boardHeight) {
    const { art, plan, layout } = memory;
    const quest = quests.find(function (item) { return item.id === plan.questId; });
    const sticker = document.createElement("button");
    sticker.type = "button";
    sticker.className = "memory-sticker";
    sticker.setAttribute("aria-label", quest.shortName + ", " + questDateFormatter.format(calendarDate(plan.completedDate)));
    sticker.setAttribute("aria-controls", "memory-details");
    sticker.setAttribute("aria-expanded", "false");
    sticker.style.left = layout.x + "%";
    sticker.style.top = layout.y / boardHeight * 100 + "%";
    sticker.style.width = art.width * layout.scale + "%";
    sticker.style.zIndex = layout.zIndex;
    sticker.style.setProperty("--rotation", layout.rotation + "deg");
    const image = document.createElement("img");
    image.src = art.image;
    image.alt = "";
    sticker.appendChild(image);
    sticker.addEventListener("click", function () { showMemoryDetails(sticker, plan, quest); });
    board.appendChild(sticker);
  }

  function renderCollection() {
    const plans = loadPlans();
    const completed = plans.filter(function (plan) { return plan.completed; });
    const { months, changes } = prepareMemoryMonths(plans, completed);
    saveMemoryLayouts(changes);
    closeMemoryDetails(false);
    monthList.replaceChildren();

    const monthKeys = Object.keys(months).sort().reverse();
    const stampCount = completed.filter(function (plan) {
      return Boolean(stickerArt[plan.questId]);
    }).length;
    const boroughs = new Set();
    completed.forEach(function (plan) {
      const quest = quests.find(function (item) { return item.id === plan.questId; });
      if (quest && quest.borough) boroughs.add(quest.borough);
    });
    document.getElementById("stamp-count").textContent =
      stampCount + (stampCount === 1 ? " stamp collected" : " stamps collected") + " · " +
      boroughs.size + (boroughs.size === 1 ? " borough explored" : " boroughs explored");
    empty.hidden = monthKeys.length > 0;
    document.getElementById("memory-empty-message").textContent =
      completed.length ? "No stickers collected yet." : "No completed quests yet.";
    monthKeys.forEach(function (month) {
      const section = document.createElement("section");
      section.className = "memory-month";
      const heading = document.createElement("h2");
      heading.textContent = memoryMonthFormat.format(calendarDate(month + "-01")).toUpperCase() + " ";
      const year = document.createElement("span");
      year.textContent = month.slice(0, 4);
      heading.appendChild(year);
      const board = document.createElement("div");
      board.className = "month-collage";
      const memories = months[month].placed;
      let boardHeight = 44;
      memories.forEach(function (memory) {
        boardHeight = Math.max(boardHeight, memory.bounds.bottom + 5);
      });
      // y is measured against board width, so a taller board keeps the old
      // stickers at the same distance from its top.
      board.style.aspectRatio = "100 / " + boardHeight;
      memories.forEach(function (memory) { renderSticker(board, memory, boardHeight); });
      section.append(heading, board);
      monthList.appendChild(section);
    });
  }

  close.addEventListener("click", function () { closeMemoryDetails(true); });
  document.addEventListener("click", function (event) {
    if (!details.contains(event.target) && !event.target.closest(".memory-sticker")) closeMemoryDetails(false);
  });
  document.addEventListener("keydown", function (event) {
    if (activeSticker && event.key === "Escape") closeMemoryDetails(true);
  });
  window.addEventListener("resize", positionDetails);
  window.addEventListener("scroll", positionDetails, { passive: true });
  window.addEventListener("pageshow", renderCollection);
  window.addEventListener("storage", function (event) {
    if (event.key === plansKey || event.key === null) renderCollection();
  });
}

initCollection();
