document.addEventListener("DOMContentLoaded", () => {
  let timeEl = document.getElementById("time");
  let expandBtn = document.getElementById("expand-btn");
  let panel = document.getElementById("details-panel");
  let quoteArea = document.getElementById("quote-area");
  function updateClock() {
    let now = new Date();

    let h = String(now.getHours()).padStart(2, "0");
    let m = String(now.getMinutes()).padStart(2, "0");
    timeEl.innerText = `${h} : ${m}`;

    let timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    let abbr = now
      .toLocaleDateString("en-US", { day: "2-digit", timeZoneName: "short" })
      .split(", ")[1];

    if (document.getElementById("timezone-val"))
      document.getElementById("timezone-val").innerText = timezone;
    if (document.getElementById("abbr"))
      document.getElementById("abbr").innerText = abbr || "GMT";

    let start = new Date(now.getFullYear(), 0, 0);
    let diff = now - start;
    let oneDay = 1000 * 60 * 60 * 24;
    let dayOfYear = Math.floor(diff / oneDay);
    if (document.getElementById("day-year-val"))
      document.getElementById("day-year-val").innerText = dayOfYear;

    let dayOfWeek = now.getDay() === 0 ? 7 : now.getDay();
    if (document.getElementById("day-week-val"))
      document.getElementById("day-week-val").innerText = dayOfWeek;

    let weekNum = Math.ceil(dayOfYear / 7);
    if (document.getElementById("week-num-val"))
      document.getElementById("week-num-val").innerText = weekNum;
    updateTheme(now.getHours());
  }
  function updateTheme(hours) {
    let body = document.body;
    let greeting = document.getElementById("greeting-text");
    let icon = document.getElementById("greeting-icon");

    if (hours >= 5 && hours < 18) {
      body.className = "day";
      if (greeting) greeting.innerText = "GOOD MORNING, IT'S CURRENTLY";
      if (icon) icon.innerText = "🌞";
    } else {
      body.className = "night";
      if (greeting) greeting.innerText = "GOOD EVENING, IT'S CURRENTLY";
      if (icon) icon.innerText = "🌙";
    }
  }

  function getBrowserLocation() {
    let cityEl = document.getElementById("city-country");
    cityEl.innerText = "IN YOUR LOACTION";
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(() => {
        let tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        cityEl.innerText = `IN ${tz.split("/")[1].toUpperCase().replace("_", " ")}`;
      });
    }
  }
  if (expandBtn) {
    expandBtn.addEventListener("click", () => {
      panel.classList.toggle("details-hidden");
      panel.classList.toggle("details-visible");

      let inVisible = panel.classList.contains("details-visible");
      document.getElementById("btn-text").innerText = inVisible
        ? "LESS"
        : "MORE";
      if (quoteArea) quoteArea.style.opacity = inVisible ? "0" : "1";
    });
  }
  setInterval(updateClock, 1000);
  updateClock();
  getBrowserLocation();
});