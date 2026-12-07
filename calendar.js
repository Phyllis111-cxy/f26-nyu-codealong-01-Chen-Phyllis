const plansKey = "nyc-side-quest-plans-v1";

function validPlanDate(value) {
  if (typeof value !== "string" || !/^[1-9]\d{3}-\d{2}-\d{2}$/.test(value)) return false;
  const date = calendarDate(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function validPlanTime(value) {
  return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
}

function loadPlans() {
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(plansKey));
  } catch {
    return [];
  }
  if (!Array.isArray(saved)) return [];

  const plans = [];
  const today = newYorkDateKey();
  saved.forEach(function (plan) {
    if (!plan || !["number", "string"].includes(typeof plan.id) ||
        !quests.some(function (quest) { return quest.id === plan.questId; }) ||
        !validPlanDate(plan.date) ||
        plans.some(function (item) {
          return item.id === plan.id || (item.questId === plan.questId && item.date === plan.date);
        })) return;
    const completed = plan.completed === true && validPlanDate(plan.completedDate) && plan.completedDate <= today;
    if (!completed && !validPlanTime(plan.time) && plan.time !== "") return;
    plans.push({
      ...plan,
      time: validPlanTime(plan.time) ? plan.time : "",
      completed,
      completedDate: completed ? plan.completedDate : null
    });
  });
  return plans;
}

function savePlans(plans) {
  try {
    localStorage.setItem(plansKey, JSON.stringify(plans));
    return true;
  } catch {
    return false;
  }
}

function displayPlanDate(plan) {
  return plan.completed ? plan.completedDate : plan.date;
}

function monthKey(year, month) {
  return new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 7);
}

function calendarMonth(year, month) {
  return {
    first: new Date(Date.UTC(year, month, 1)).getUTCDay(),
    days: new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  };
}

function clockKey(minutes) {
  return String(Math.floor(minutes / 60)).padStart(2, "0") + ":" + String(minutes % 60).padStart(2, "0");
}

function clockMinutes(time) {
  const parts = time.split(":");
  return Number(parts[0]) * 60 + Number(parts[1]);
}

// Hours already recorded in the quest data, expressed in NYC minutes since midnight.
const planningHours = {
  1: [600, 1140], 3: [900, 1200], 11: [660, 1080], 12: [720, 1020],
  13: [1020, 1320], 14: [1020, 1200], 15: [660, 1080],
  16: [840, 1080], 17: [600, 1260], 18: [1020, 1140],
  19: [600, 1260], 22: [600, 1020], 25: [1200, 1380]
};

function planAvailability(quest, date) {
  if (!validPlanDate(date)) return {};
  if (quest.startDate && date < quest.startDate) return { closed: true, note: "This quest has not started on that date." };
  if (quest.endDate && date > quest.endDate) return { closed: true, note: "This quest has ended by that date." };
  const knownDays = Boolean(questSchedules[quest.id]);
  if (knownDays && !isQuestOpenOnDate(quest, date)) {
    return { closed: true, note: "This quest is closed or unavailable on that date." };
  }

  const day = calendarDate(date).getUTCDay();
  const monthDay = date.slice(5);
  let hours = planningHours[quest.id];
  let earlyMax;
  if (quest.id === 5 && !["12-24", "12-25", "12-31", "01-01"].includes(monthDay)) {
    hours = [day === 0 || day === 6 ? 600 : 660, 1200];
  }
  if (quest.id === 6) {
    if (date === "2026-12-24") hours = [600, 1080];
    else if (date >= "2026-12-17" && date <= "2026-12-23") hours = [600, 1200];
    else hours = day === 0 ? [660, 1080] : [600, 1140];
  }
  if (quest.id === 21) hours = [day === 6 ? 600 : 720, 1080];
  if (quest.id === 23) hours = [660, day === 0 ? 960 : 1080];
  if (quest.id === 24) {
    hours = [360, day >= 5 ? 1650 : 1560];
    const previousClose = day === 6 || day === 0 ? 210 : 120;
    if (previousClose >= quest.duration) earlyMax = clockKey(previousClose - quest.duration);
  }
  const unconfirmedDays = "Opening days are unconfirmed. Check the source for this date and time.";
  if (!hours) return {
    verify: true,
    note: knownDays ? "Exact hours vary or are unconfirmed. Check the source before saving." : unconfirmedDays
  };
  const latest = Math.min(1439, hours[1] - quest.duration);
  return {
    min: clockKey(hours[0]), max: clockKey(latest), earlyMax, verify: !knownDays,
    note: knownDays ? "Choose a start time that fits the listed hours and the full quest duration." : unconfirmedDays
  };
}

function planFitsHours(time, availability) {
  if (!validPlanTime(time)) return false;
  return !availability.min || (time >= availability.min && time <= availability.max) ||
    Boolean(availability.earlyMax && time <= availability.earlyMax);
}

const planDateFormat = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC", weekday: "long", month: "long", day: "numeric"
});
const planMonthFormat = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", month: "long" });
const planTimeFormat = new Intl.DateTimeFormat("en-US", { timeZone: "UTC", hour: "numeric", minute: "2-digit" });

function displayPlanTime(time) {
  const date = calendarDate("2000-01-01");
  date.setUTCMinutes(clockMinutes(time));
  return planTimeFormat.format(date);
}

// The same planner opens from Explore details, a tarot result, or an existing plan.
const planDialog = document.getElementById("calendar-grid") || document.getElementById("quest-dialog")
  ? createPlanDialog()
  : null;
let editingQuest = null;
let editingPlan = null;
let planTrigger = null;

function createPlanDialog() {
  const dialog = document.createElement("dialog");
  dialog.className = "quest-dialog plan-dialog";
  dialog.id = "plan-dialog";
  dialog.setAttribute("aria-labelledby", "plan-heading");
  dialog.innerHTML = `
    <h2 id="plan-heading">Add to Calendar</h2>
    <h3 id="plan-quest"></h3>
    <p id="plan-facts"></p>
    <form id="plan-form" novalidate>
      <div class="plan-inputs">
        <label>Choose a date <input id="plan-date" type="date" required autofocus></label>
        <label>Choose a time <input id="plan-time" type="time" required></label>
      </div>
      <p id="plan-hours"></p>
      <p id="plan-reservation"></p>
      <p id="plan-availability" aria-live="polite"></p>
      <a id="plan-source" target="_blank" rel="noopener noreferrer">Check activity source ↗</a>
      <label id="plan-verify-row" hidden><input id="plan-verify" type="checkbox"> I checked the source for this date and time.</label>
      <p class="plan-note">Saving a plan does not make a reservation.</p>
      <p id="plan-error" role="alert" hidden></p>
      <div class="plan-actions"><button class="calendar-primary" id="plan-submit" type="submit">Add to Calendar</button><button class="calendar-secondary" id="plan-cancel" type="button">Cancel</button></div>
    </form>
    <div id="plan-success" hidden>
      <p role="status" id="plan-success-message"></p>
      <div class="plan-actions"><a class="calendar-primary" id="plan-view">View Calendar</a><button class="calendar-secondary" id="plan-done" type="button">Done</button></div>
    </div>`;
  document.body.appendChild(dialog);
  const date = dialog.querySelector("#plan-date");
  date.addEventListener("input", function () {
    dialog.querySelector("#plan-verify").checked = false;
    updatePlanHours();
  });
  dialog.querySelector("#plan-time").addEventListener("input", function () {
    dialog.querySelector("#plan-verify").checked = false;
    updatePlanHours();
  });
  dialog.querySelector("#plan-form").addEventListener("submit", savePlanFromForm);
  dialog.querySelector("#plan-cancel").addEventListener("click", function () { dialog.close(); });
  dialog.querySelector("#plan-done").addEventListener("click", function () { dialog.close(); });
  dialog.querySelector("#plan-view").addEventListener("click", function () {
    document.dispatchEvent(new Event("calendar:visit"));
  });
  dialog.addEventListener("close", function () {
    if (planTrigger && planTrigger.isConnected) planTrigger.focus({ preventScroll: true });
  });
  return dialog;
}

function openPlanDialog(quest, plan, trigger) {
  if (!quest || !planDialog || planDialog.open) return;
  editingQuest = quest;
  editingPlan = plan;
  planTrigger = trigger;
  const schedule = questSchedules[quest.id];
  const date = planDialog.querySelector("#plan-date");
  const time = planDialog.querySelector("#plan-time");
  const source = planDialog.querySelector("#plan-source");
  const link = (schedule && schedule.link) || quest.eventLink;
  planDialog.querySelector("#plan-heading").textContent = plan ? "Edit Plan" : "Add to Calendar";
  planDialog.querySelector("#plan-submit").textContent = plan ? "Save Changes" : "Add to Calendar";
  planDialog.querySelector("#plan-quest").textContent = quest.title;
  planDialog.querySelector("#plan-facts").textContent =
    [quest.location, quest.duration + " minutes", questPriceLabel(quest, schedule)].filter(Boolean).join(" · ");
  planDialog.querySelector("#plan-hours").textContent = "Opening hours · " +
    ((schedule && schedule.hours) || quest.openingHours || "Check source");
  planDialog.querySelector("#plan-reservation").textContent = "Reservation · " +
    ((schedule && schedule.rsvp) || quest.rsvp || "Check source");
  source.hidden = !link;
  if (link) source.href = link;
  const today = newYorkDateKey();
  date.min = plan && plan.date < today ? plan.date : today;
  date.max = quest.endDate || "";
  date.value = plan ? plan.date : today;
  time.value = plan ? plan.time : "";
  planDialog.querySelector("#plan-verify").checked = false;
  planDialog.querySelector("#plan-form").hidden = false;
  planDialog.querySelector("#plan-success").hidden = true;
  updatePlanHours();
  planDialog.showModal();
}

function updatePlanHours() {
  const date = planDialog.querySelector("#plan-date").value;
  const time = planDialog.querySelector("#plan-time");
  const availability = planAvailability(editingQuest, date);
  const error = planDialog.querySelector("#plan-error");
  error.hidden = true;
  time.min = availability.earlyMax ? "" : availability.min || "";
  time.max = availability.earlyMax ? "" : availability.max || "";
  planDialog.querySelector("#plan-availability").textContent = availability.note || "";
  planDialog.querySelector("#plan-verify-row").hidden = !availability.verify;
  planDialog.querySelector("#plan-submit").disabled = Boolean(availability.closed);
}

function planError(message) {
  const error = planDialog.querySelector("#plan-error");
  error.textContent = message;
  error.hidden = false;
}

function savePlanFromForm(event) {
  event.preventDefault();
  const date = planDialog.querySelector("#plan-date").value;
  const time = planDialog.querySelector("#plan-time").value;
  const availability = planAvailability(editingQuest, date);
  if (!validPlanDate(date) || (date < newYorkDateKey() && (!editingPlan || date !== editingPlan.date))) {
    return planError("Choose today or a future date in New York.");
  }
  if (availability.closed) return planError(availability.note);
  if (!validPlanTime(time)) return planError("Choose a time in New York.");
  if (!planFitsHours(time, availability)) return planError("Choose a start time within the quest’s opening hours.");
  if (availability.verify && !planDialog.querySelector("#plan-verify").checked) {
    return planError("Check the activity source and confirm this date and time.");
  }

  const plans = loadPlans();
  const previous = editingPlan && plans.find(function (plan) { return plan.id === editingPlan.id; });
  if (editingPlan && !previous) return planError("This plan was removed. Open the calendar again.");
  if (plans.some(function (plan) {
    return plan.questId === editingQuest.id && plan.date === date && (!previous || previous.id !== plan.id);
  })) return planError("This quest is already on your calendar for that date.");

  let id = Date.now();
  while (plans.some(function (plan) { return plan.id === id; })) id++;
  const updated = previous
    ? { ...previous, date, time }
    : { id, questId: editingQuest.id, date, time, completed: false, completedDate: null };
  const next = previous ? plans.map(function (plan) { return plan.id === previous.id ? updated : plan; }) : [...plans, updated];
  if (!savePlans(next)) return planError("Your browser could not save the plan. Check that local storage is available.");

  const shownDate = displayPlanDate(updated);
  const onCalendar = Boolean(document.getElementById("calendar-grid"));
  if (onCalendar) {
    planDialog.close();
    document.dispatchEvent(new CustomEvent("calendar:change", { detail: { date: shownDate, message: previous ? "Plan updated." : "Added to your calendar." } }));
    return;
  }

  const calendar = new URL("calendar.html", location.href);
  calendar.searchParams.set("date", shownDate);
  calendar.searchParams.set("from", location.pathname.split("/").pop() + location.search + location.hash);
  const link = planDialog.querySelector("#plan-view");
  link.href = calendar.href;
  planDialog.querySelector("#plan-success-message").textContent =
    "Added to your calendar for " + planDateFormat.format(calendarDate(date)) + " at " + displayPlanTime(time) + ".";
  planDialog.querySelector("#plan-form").hidden = true;
  planDialog.querySelector("#plan-success").hidden = false;
  link.focus();
}

const calendarGrid = document.getElementById("calendar-grid");
if (calendarGrid) initCalendar();

function initCalendar() {
  const params = new URLSearchParams(location.search);
  const requestedDate = params.get("date");
  let selectedDay = validPlanDate(requestedDate) ? requestedDate : newYorkDateKey();
  let visibleMonth = selectedDay.slice(0, 7);
  let plans = loadPlans();

  const from = params.get("from");
  if (from && /^explore\.html(?:[?#]|$)/.test(from)) {
    const back = document.getElementById("calendar-return");
    back.href = from;
    if (back.hash === "#surprise") back.textContent = "← Back to Surprise Me";
    back.hidden = false;
  }

  const feedback = document.getElementById("calendar-feedback");
  const list = document.getElementById("calendar-day-plans");
  const completeDialog = document.createElement("dialog");
  completeDialog.className = "quest-dialog plan-dialog";
  completeDialog.setAttribute("aria-labelledby", "completion-title");
  completeDialog.innerHTML = `
    <h2 id="completion-title">Mark as Completed</h2>
    <p id="completion-quest"></p>
    <form novalidate>
      <label class="completion-date">When did you go? <input type="date" id="completion-date" required autofocus></label>
      <p class="plan-note">The check mark appears on the day you went. Monthly totals follow the plan’s original date.</p>
      <p id="completion-error" role="alert" hidden></p>
      <div class="plan-actions"><button class="calendar-primary" type="submit">Mark as Completed</button><button class="calendar-secondary" type="button">Cancel</button></div>
    </form>`;
  document.body.appendChild(completeDialog);
  let completingId = null;

  function showFeedback(message) {
    feedback.textContent = message;
    feedback.hidden = !message;
  }

  function plansForDay(day) {
    return plans.filter(function (plan) { return displayPlanDate(plan) === day; })
      .sort(function (a, b) {
        const aTime = a.completed && a.completedDate !== a.date ? "" : a.time;
        const bTime = b.completed && b.completedDate !== b.date ? "" : b.time;
        return aTime.localeCompare(bTime);
      });
  }

  function findQuest(id) {
    return quests.find(function (quest) { return quest.id === id; });
  }

  function renderStats() {
    const monthly = plans.filter(function (plan) { return plan.date.startsWith(visibleMonth); });
    const completeCount = monthly.filter(function (plan) { return plan.completed; }).length;
    document.getElementById("stat-planned").textContent = monthly.length;
    document.getElementById("stat-completed").textContent = completeCount;
    document.getElementById("stat-to-explore").textContent = monthly.length - completeCount;
    document.getElementById("calendar-stat-note").hidden = !plans.some(function (plan) {
      return plan.completed && plan.date.slice(0, 7) !== plan.completedDate.slice(0, 7) &&
        (plan.date.startsWith(visibleMonth) || plan.completedDate.startsWith(visibleMonth));
    });
  }

  function renderCalendar() {
    const firstOfMonth = calendarDate(visibleMonth + "-01");
    const today = newYorkDateKey();
    const year = firstOfMonth.getUTCFullYear();
    const month = firstOfMonth.getUTCMonth();
    const monthInfo = calendarMonth(year, month);
    document.getElementById("calendar-month").textContent = planMonthFormat.format(firstOfMonth).toUpperCase();
    document.getElementById("calendar-year").textContent = year;
    calendarGrid.textContent = "";
    const cells = Math.ceil((monthInfo.first + monthInfo.days) / 7) * 7;

    for (let index = 0; index < cells; index++) {
      const dayNumber = index - monthInfo.first + 1;
      if (dayNumber < 1 || dayNumber > monthInfo.days) {
        const blank = document.createElement("div");
        blank.className = "calendar-blank";
        blank.setAttribute("aria-hidden", "true");
        calendarGrid.appendChild(blank);
        continue;
      }

      const day = visibleMonth + "-" + String(dayNumber).padStart(2, "0");
      const daily = plansForDay(day);
      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "calendar-day";
      cell.dataset.date = day;
      cell.setAttribute("aria-pressed", String(day === selectedDay));
      if (day === today) cell.setAttribute("aria-current", "date");
      const names = daily.map(function (plan) {
        return findQuest(plan.questId).shortName + (plan.completed ? " completed" : "");
      });
      cell.setAttribute("aria-label", planDateFormat.format(calendarDate(day)) +
        (names.length ? " · " + names.join(", ") : " · No quests"));
      const number = document.createElement("span");
      number.className = "day-number";
      number.textContent = dayNumber;
      cell.appendChild(number);

      daily.slice(0, 2).forEach(function (plan) {
        const quest = findQuest(plan.questId);
        const entry = document.createElement("span");
        entry.className = "calendar-entry";
        entry.setAttribute("aria-hidden", "true");
        const name = document.createElement("span");
        name.className = "calendar-handwriting";
        name.dataset.category = quest.category;
        name.textContent = quest.shortName;
        name.title = quest.shortName;
        entry.appendChild(name);
        if (plan.completed) {
          const check = document.createElement("span");
          check.className = "calendar-check";
          check.textContent = "✓";
          entry.appendChild(check);
        }
        cell.appendChild(entry);
      });
      if (daily.length > 2) {
        const more = document.createElement("span");
        more.className = "calendar-more";
        more.textContent = "+" + (daily.length - 2) + " more";
        cell.appendChild(more);
      }
      calendarGrid.appendChild(cell);
    }
  }

  function planButton(label, action) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-secondary";
    button.textContent = label;
    button.addEventListener("click", action);
    return button;
  }

  function completionSlider(plan, quest) {
    const slider = document.createElement("button");
    slider.type = "button";
    slider.className = "completion-slider";
    slider.setAttribute("aria-label", "Slide to complete " + quest.shortName);
    slider.innerHTML = '<span class="completion-thumb" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10h11m-4-4 4 4-4 4"/></svg></span><span>Slide to complete</span>';
    const thumb = slider.querySelector(".completion-thumb");
    let pointer = null;
    let startX = 0;
    let progress = 0;

    slider.addEventListener("pointerdown", function (event) {
      if (!event.isPrimary || event.button !== 0 || !thumb.contains(event.target)) return;
      pointer = event.pointerId;
      startX = event.clientX;
      slider.setPointerCapture(pointer);
      slider.classList.add("is-dragging");
    });
    slider.addEventListener("pointermove", function (event) {
      if (event.pointerId !== pointer) return;
      const travel = slider.clientWidth - thumb.offsetWidth - 8;
      progress = Math.max(0, Math.min(1, (event.clientX - startX) / travel));
      slider.style.setProperty("--slide-progress", progress);
    });

    function resetSlide() {
      pointer = null;
      progress = 0;
      slider.classList.remove("is-dragging");
      slider.style.removeProperty("--slide-progress");
    }

    slider.addEventListener("pointerup", function (event) {
      if (event.pointerId !== pointer) return;
      const completedSlide = progress >= 0.85;
      resetSlide();
      if (completedSlide) openCompletion(plan, quest);
    });
    slider.addEventListener("pointercancel", resetSlide);
    slider.addEventListener("lostpointercapture", resetSlide);
    slider.addEventListener("click", function (event) {
      // Native button activation via Enter, Space or assistive technology.
      if (event.detail === 0) openCompletion(plan, quest);
    });
    return slider;
  }

  document.addEventListener("click", function (event) {
    list.querySelectorAll(".calendar-plan-more[open]").forEach(function (more) {
      if (!more.contains(event.target)) more.open = false;
    });
  });

  list.addEventListener("keydown", function (event) {
    const more = event.target.closest(".calendar-plan-more[open]");
    if (event.key !== "Escape" || !more) return;
    more.open = false;
    more.querySelector("summary").focus({ preventScroll: true });
  });

  function renderDayQuests() {
    const daily = plansForDay(selectedDay);
    document.getElementById("calendar-selected-date").textContent = planDateFormat.format(calendarDate(selectedDay));
    document.getElementById("calendar-day-count").textContent = daily.length + (daily.length === 1 ? " quest" : " quests");
    document.getElementById("calendar-empty").hidden = daily.length !== 0;
    list.textContent = "";
    daily.forEach(function (plan) {
      const quest = findQuest(plan.questId);
      const card = document.createElement("article");
      card.className = "calendar-plan paper-panel";
      const category = document.createElement("span");
      category.className = "category-sticker";
      category.dataset.category = quest.category;
      category.textContent = quest.category;
      const title = document.createElement("h3");
      title.textContent = quest.title;
      const meta = document.createElement("p");
      const moved = plan.completed && plan.completedDate !== plan.date;
      const plannedTime = plan.time ? displayPlanTime(plan.time) : "";
      const timeLabel = moved
        ? "Original plan: " + questDateFormatter.format(calendarDate(plan.date)) + (plannedTime ? " at " + plannedTime : "")
        : plannedTime;
      meta.textContent = [timeLabel, quest.duration + " minutes",
        questPriceLabel(quest, questSchedules[quest.id])].filter(Boolean).join(" · ");
      const location = document.createElement("p");
      location.className = "calendar-plan-location";
      location.textContent = quest.location;
      const status = document.createElement("strong");
      status.className = plan.completed ? "calendar-completed" : "calendar-planned";
      status.textContent = plan.completed ? "✓ Completed" : "Planned";
      const heading = document.createElement("header");
      heading.className = "calendar-plan-heading";
      heading.append(category, status);

      const actions = document.createElement("footer");
      actions.className = "calendar-plan-actions";
      const view = planButton("View details", function (event) {
        openQuestDetails(quest.id, event.currentTarget);
      });
      view.classList.add("plan-view-details");

      const more = document.createElement("details");
      more.className = "calendar-plan-more";
      const summary = document.createElement("summary");
      summary.innerHTML = 'More <span aria-hidden="true">···</span>';
      const menu = document.createElement("div");
      menu.className = "calendar-plan-menu";
      function manage(label, action) {
        return planButton(label, function () {
          more.open = false;
          summary.focus({ preventScroll: true });
          action();
        });
      }
      menu.appendChild(manage("Edit plan", function () { openPlanDialog(quest, plan, summary); }));
      if (plan.completed) {
        menu.append(
          manage("Edit completion date", function () { openCompletion(plan, quest); }),
          manage("Undo completion", function () { updateCompletion(plan.id, null); })
        );
      }
      const remove = manage("Remove from Calendar", function () {
        if (window.confirm("Remove " + quest.title + " from your calendar?")) removeQuest(plan.id);
      });
      remove.classList.add("plan-remove");
      menu.appendChild(remove);
      more.append(summary, menu);
      more.addEventListener("toggle", function () {
        if (!more.open) return;
        const trigger = summary.getBoundingClientRect();
        const nav = document.querySelector(".bottom-bar");
        const visibleBottom = nav ? nav.getBoundingClientRect().top : window.innerHeight;
        more.classList.toggle("opens-up",
          trigger.bottom + menu.offsetHeight + 4 > visibleBottom &&
          trigger.top > menu.offsetHeight + 4);
      });
      actions.append(view, more);
      card.append(heading, title, meta, location, actions);
      if (!plan.completed) card.appendChild(completionSlider(plan, quest));
      list.appendChild(card);
    });
  }

  function render() {
    renderCalendar();
    renderDayQuests();
    renderStats();
  }

  function showDay(day) {
    selectedDay = day;
    visibleMonth = day.slice(0, 7);
  }

  function changeMonth(change) {
    const first = calendarDate(visibleMonth + "-01");
    const year = first.getUTCFullYear();
    const month = first.getUTCMonth() + change;
    const next = monthKey(year, month);
    if (!validPlanDate(next + "-01")) return;
    const today = newYorkDateKey();
    showDay(today.startsWith(next) ? today : next + "-01");
    showFeedback("");
    render();
  }

  function openCompletion(plan, quest) {
    completingId = plan.id;
    const date = completeDialog.querySelector("#completion-date");
    date.max = newYorkDateKey();
    date.value = plan.completed ? plan.completedDate : date.max;
    completeDialog.querySelector("#completion-title").textContent =
      plan.completed ? "Edit Completion Date" : "Mark as Completed";
    completeDialog.querySelector('button[type="submit"]').textContent =
      plan.completed ? "Save Date" : "Mark as Completed";
    completeDialog.querySelector("#completion-quest").textContent = quest.title;
    completeDialog.querySelector("#completion-error").hidden = true;
    completeDialog.showModal();
  }

  function completeQuest(event) {
    event.preventDefault();
    const date = completeDialog.querySelector("#completion-date").value;
    if (!validPlanDate(date) || date > newYorkDateKey()) {
      const error = completeDialog.querySelector("#completion-error");
      error.textContent = "Choose today or a past date in New York.";
      error.hidden = false;
      return;
    }
    if (updateCompletion(completingId, date)) completeDialog.close();
  }

  function updateCompletion(id, date) {
    const latest = loadPlans();
    const plan = latest.find(function (item) { return item.id === id; });
    if (!plan) {
      showFeedback("This plan is no longer on your calendar.");
      plans = latest;
      render();
      return true;
    }
    const editingDate = Boolean(date && plan.completed);
    plan.completed = Boolean(date);
    plan.completedDate = date;
    if (!date) delete plan.completedTime;
    if (!savePlans(latest)) {
      const message = "Your browser could not save this change.";
      if (completeDialog.open) {
        const error = completeDialog.querySelector("#completion-error");
        error.textContent = message;
        error.hidden = false;
      } else showFeedback(message);
      return false;
    }
    plans = latest;
    showDay(displayPlanDate(plan));
    if (editingDate) showFeedback("Completion date updated.");
    else if (date) showFeedback("Quest marked as completed.");
    else showFeedback("Quest restored to its planned date.");
    render();
    return true;
  }

  function removeQuest(id) {
    const latest = loadPlans();
    const next = latest.filter(function (item) { return item.id !== id; });
    if (!savePlans(next)) return showFeedback("Your browser could not remove this plan.");
    plans = next;
    showFeedback("Quest removed from your calendar.");
    render();
  }

  calendarGrid.addEventListener("click", function (event) {
    const cell = event.target.closest("[data-date]");
    if (!cell) return;
    showDay(cell.dataset.date);
    showFeedback("");
    render();
    calendarGrid.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  });
  document.getElementById("previous-month").addEventListener("click", function () { changeMonth(-1); });
  document.getElementById("next-month").addEventListener("click", function () { changeMonth(1); });
  completeDialog.querySelector("form").addEventListener("submit", completeQuest);
  completeDialog.querySelector('button[type="button"]').addEventListener("click", function () { completeDialog.close(); });

  document.addEventListener("calendar:change", function (event) {
    plans = loadPlans();
    showDay(event.detail.date);
    showFeedback(event.detail.message);
    render();
  });
  window.addEventListener("storage", function (event) {
    if (event.key !== plansKey && event.key !== null) return;
    plans = loadPlans();
    render();
  });
  window.addEventListener("pageshow", function () {
    plans = loadPlans();
    render();
  });
  render();
}
