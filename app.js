// app.js — Real-time meal display logic

function getDayKey() {
  const days = ["SUN", "MON", "TUE", "WED", "THS", "FRI", "SAT"];
  return days[new Date().getDay()];
}

function getMinutes() {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
}

function getClockString() {
  const now = new Date();
  return now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
}

function getCurrentMeal(mins) {
  for (const m of MEAL_WINDOWS) {
    if (mins >= m.start && mins < m.end) return { ...m, status: "serving" };
  }
  return null;
}

function getNextMeal(mins) {
  for (const m of MEAL_WINDOWS) {
    if (m.start > mins) return { ...m, status: "upcoming" };
  }
  return null;
}

function formatTime(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h > 12 ? h - 12 : (h === 0 ? 12 : h);
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function renderMealCard(dayKey, mealInfo, nextMeal) {
  const container = document.getElementById("meal-display");
  const items = MENU[dayKey][mealInfo.key] || [];

  if (mealInfo.status === "serving") {
    container.innerHTML = `
      <div class="meal-card">
        <div class="meal-header">
          <div class="meal-icon">${mealInfo.icon}</div>
          <div class="meal-title-block">
            <div class="meal-name">${mealInfo.label}</div>
            <div class="meal-day">${DAY_NAMES[dayKey]} · Now Serving</div>
          </div>
          <span class="meal-status-badge badge-serving">● Open</span>
        </div>
        <div class="meal-items">
          ${items.map((item, i) =>
            `<span class="food-chip${i < 2 ? " highlight" : ""}">${item}</span>`
          ).join("")}
        </div>
        ${nextMeal ? `<div class="next-meal-hint">Next: <strong>${nextMeal.label}</strong> starts at ${formatTime(nextMeal.start)}</div>` : ""}
      </div>`;
  } else {
    // Kitchen closed
    const next = nextMeal;
    container.innerHTML = `
      <div class="meal-card closed">
        <div class="meal-header">
          <div class="meal-icon">🍽️</div>
          <div class="meal-title-block">
            <div class="meal-name">Kitchen Closed</div>
            <div class="meal-day">${DAY_NAMES[dayKey]}</div>
          </div>
          <span class="meal-status-badge badge-closed">⏸ Closed</span>
        </div>
        <div class="closed-msg">No meal is being served right now.</div>
        ${next ? `<div class="next-meal-hint">Next: <strong>${next.label}</strong> at ${formatTime(next.start)} — ${next.icon} ${(MENU[dayKey][next.key] || []).slice(0,3).join(", ")}…</div>` : ""}
      </div>`;
  }
}

function highlightTimeline(activeMealKey) {
  MEAL_WINDOWS.forEach(m => {
    const el = document.getElementById("tl-" + m.key);
    if (el) {
      el.classList.toggle("active", m.key === activeMealKey);
    }
  });
}

function renderWeekGrid() {
  const container = document.getElementById("week-grid");
  const todayKey = getDayKey();
  container.innerHTML = DAYS_ORDER.map(day => `
    <div class="day-row${day === todayKey ? " today" : ""}">
      <div class="day-header">
        <span>${DAY_NAMES[day]}</span>
        ${day === todayKey ? '<span class="today-tag">Today</span>' : ""}
      </div>
      <div class="meal-cols">
        ${["breakfast","lunch","snacks","dinner"].map(meal => `
          <div class="meal-col">
            <div class="meal-col-label label-${meal}">${meal}</div>
            <div class="meal-col-text">${(MENU[day][meal] || []).filter(i => i !== "— OR —" && !i.startsWith("—")).join(", ")}</div>
          </div>
        `).join("")}
      </div>
    </div>
  `).join("");
}

let lastMealKey = null;
let lastDayKey = null;

function update() {
  const dayKey = getDayKey();
  const mins   = getMinutes();
  const current = getCurrentMeal(mins);
  const next    = getNextMeal(mins);

  // Clock — always update
  document.getElementById("clock").textContent = getClockString();

  // Live label — always update
  if (current) {
    document.getElementById("live-label").textContent =
      `Currently serving: ${current.label} · Ends at ${formatTime(current.end)}`;
  } else if (next) {
    document.getElementById("live-label").textContent =
      `Next meal: ${next.label} · Starts at ${formatTime(next.start)}`;
  } else {
    document.getElementById("live-label").textContent = "All meals done for today. See you tomorrow!";
  }

  // Only re-render meal card when meal changes (not every second)
  const currentKey = current ? current.key : "closed";
  if (currentKey !== lastMealKey || dayKey !== lastDayKey) {
    renderMealCard(dayKey, current || { key: "breakfast", label: "Breakfast", icon: "🌅", status: "closed" }, next);
    highlightTimeline(current ? current.key : null);
    lastMealKey = currentKey;
    lastDayKey = dayKey;
  }
}

// Init
renderWeekGrid();
update();
setInterval(update, 1000);
