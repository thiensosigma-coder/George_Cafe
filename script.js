(function () {
  const statusEl = document.getElementById("open-status");
  if (!statusEl) return;

  const now = new Date();
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Los_Angeles",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit"
  });

  const parts = formatter.formatToParts(now).reduce((acc, part) => {
    acc[part.type] = part.value;
    return acc;
  }, {});

  const hour = Number(parts.hour);
  const minute = Number(parts.minute);
  const totalMinutes = hour * 60 + minute;

  const openMinutes = 8 * 60;
  const closeMinutes = 14 * 60;

  if (totalMinutes >= openMinutes && totalMinutes < closeMinutes) {
    statusEl.textContent = "Open now until 2:00 PM - no long waits, pull up today.";
  } else {
    statusEl.textContent = "Closed right now - open daily 8:00 AM to 2:00 PM.";
  }
})();
