const doctor = {
  birth: "1987-06-18",
};

const days = ["Mon 21", "Tue 22", "Wed 23", "Thu 24", "Fri 25"];

const appointments = [
  { patient: "Olivia Martin", day: 0, time: "09:00", kind: "Follow-up" },
  { patient: "David Walker",  day: 0, time: "10:00", kind: "Visit" },
  { patient: "Sophia Patel",  day: 0, time: "10:30", kind: "Visit" },
  { patient: "Emma Thompson", day: 1, time: "11:00", kind: "Visit" },
  { patient: "Liam Robinson", day: 2, time: "11:00", kind: "Follow-up" },
  { patient: "William Scott", day: 3, time: "13:00", kind: "Visit" },
  { patient: "Noah Anderson", day: 4, time: "10:00", kind: "Follow-up" },
];

const $ = (selector) => document.querySelector(selector);

// Age as of the mockup date (21 Jul 2025). Use new Date() for real data.
function ageOf(birth) {
  const b = new Date(birth);
  const now = new Date(2025, 6, 21);
  let age = now.getFullYear() - b.getFullYear();
  const birthday = new Date(now.getFullYear(), b.getMonth(), b.getDate());
  if (now < birthday) age--;
  return age;
}

function toast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2200);
}

const toMinutes = (time) => {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
};

const toTime = (minutes) =>
  String(Math.floor(minutes / 60)).padStart(2, "0") +
  ":" +
  String(minutes % 60).padStart(2, "0");

function showDetail(appt, button) {
  document
    .querySelectorAll(".appt")
    .forEach((el) => el.setAttribute("aria-pressed", "false"));
  button.setAttribute("aria-pressed", "true");

  const detail = $("#detail");
  detail.style.display = "block";
  detail.innerHTML =
    `<b>${appt.patient}</b> — ${days[appt.day]} Jul, ` +
    `${appt.time}–${toTime(toMinutes(appt.time) + 30)} · ${appt.kind}`;
}

function renderCalendar() {
  const cal = $("#cal");

  // Day headers
  cal.innerHTML =
    "<div></div>" +
    days
      .map((d, i) => `<div class="dh ${i === 0 ? "today" : ""}">${d}</div>`)
      .join("");

  // Hour labels (09:00 – 16:00)
  const hours = Array.from(
    { length: 8 },
    (_, i) => `<div>${String(9 + i).padStart(2, "0")}:00</div>`
  ).join("");
  cal.insertAdjacentHTML("beforeend", `<div class="hours">${hours}</div>`);

  // One column per day, with positioned appointments
  days.forEach((_, dayIndex) => {
    const col = document.createElement("div");
    col.className = "col";

    appointments
      .filter((a) => a.day === dayIndex)
      .forEach((a) => {
        const btn = document.createElement("button");
        btn.className = "appt";
        btn.setAttribute("aria-pressed", "false");
        btn.style.top = ((toMinutes(a.time) - 540) * 64) / 60 + "px";
        btn.innerHTML = `<b>${a.patient}</b>${a.time} · ${a.kind}`;
        btn.addEventListener("click", () => showDetail(a, btn));
        col.appendChild(btn);
      });

    cal.appendChild(col);
  });
}

function renderStats() {
  const today = appointments.filter((a) => a.day === 0);
  $("#s-today").textContent = today.length;
  $("#s-week").textContent = appointments.length;
  $("#s-next").textContent = today[0].time;
}

function renderDetails() {
  const birthText = new Date(doctor.birth).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  $("#d-age").textContent = `${birthText} · ${ageOf(doctor.birth)} years`;
}

renderCalendar();
renderStats();
renderDetails();
$("#signout").addEventListener("click", () => toast("Signed out"));