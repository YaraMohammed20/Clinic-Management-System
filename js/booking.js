const doctors = {
    sarah: {
        name: "Dr. Sarah Wilson",
        specialty: "Cardiology",
        experience: "12 years experience",
        price: "100$",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
        hours: "Working hours: Mon-Fri, 09:00-16:00 · 30-minute visits"
    },

    james: {
        name: "Dr. James Miller",
        specialty: "Dermatology",
        experience: "8 years experience",
        price: "80$",
        image: "https://randomuser.me/api/portraits/men/32.jpg",
        hours: "Working hours: Mon-Fri, 09:00-16:00 · 30-minute visits"
    },

    emily: {
        name: "Dr. Emily Clark",
        specialty: "Pediatrics",
        experience: "10 years experience",
        price: "90$",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
        hours: "Working hours: Mon-Fri, 09:00-16:00 · 30-minute visits"
    },

    david: {
        name: "Dr. David Brown",
        specialty: "Neurology",
        experience: "15 years experience",
        price: "120$",
        image: "https://randomuser.me/api/portraits/men/75.jpg",
        hours: "Working hours: Mon-Fri, 09:00-16:00 · 30-minute visits"
    }
};

const doctorSelect = document.getElementById("doctor");

const doctorName = document.getElementById("doctorName");
const doctorSpecialty = document.getElementById("doctorSpecialty");
const doctorImage = document.getElementById("doctorImage");
const doctorPrice = document.getElementById("doctorPrice");
const workingHours = document.getElementById("workingHours");

const dateGrid = document.getElementById("dateGrid");
const timeGrid = document.getElementById("timeGrid");

const selectedDateText = document.getElementById("selectedDateText");
const selectedTimeText = document.getElementById("selectedTimeText");

const monthLabel = document.getElementById("monthLabel");

const confirmBtn = document.getElementById("confirmBtn");

const confirmationModal = document.getElementById("confirmationModal");
const confirmationMessage = document.getElementById("confirmationMessage");
const closeModalBtn = document.getElementById("closeModalBtn");

const prevWeekBtn = document.getElementById("prevWeek");
const nextWeekBtn = document.getElementById("nextWeek");

let currentWeekStart = new Date(2025, 6, 21);

let selectedDate = new Date(2025, 6, 21);
let selectedTime = "11:00";

let weekOffset = 0;

const timeSlots = [
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30"
];

const bookedSlots = {
    sarah: ["09:00", "10:00", "10:30"],
    james: ["09:30", "11:30"],
    emily: ["10:00", "12:00"],
    david: ["09:00", "13:30"]
};

function formatDate(date) {
    return date.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function formatShortDate(date) {

    return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });
}

function getWeekDates() {

    const dates = [];

    for (let i = 0; i < 5; i++) {
        const date = new Date(currentWeekStart);

        date.setDate(currentWeekStart.getDate() + i);

        dates.push(date);
    }
    return dates;
}

function renderCalendar() {

    dateGrid.innerHTML = "";

    const dates = getWeekDates();

    monthLabel.textContent = dates[0].toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });

    dates.forEach(date => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "date-card";

        if (date.toDateString() === selectedDate.toDateString()) {
            button.classList.add("selected");
        }

        button.innerHTML = `
            <span class="day-name">
                ${date.toLocaleDateString("en-US", {
                    weekday: "short"
                }).toUpperCase()}
            </span>

            <span class="day-number">
                ${date.getDate()}
            </span>
        `;

        button.addEventListener("click", function () {

            selectedDate = new Date(date);

            selectedTime = null;

            renderCalendar();
            renderTimeSlots();
            updateSummary();
        });
        dateGrid.appendChild(button);
    });
}

function renderTimeSlots() {

    timeGrid.innerHTML = "";

    const doctorId = doctorSelect.value;

    const unavailable = bookedSlots[doctorId] || [];

    timeSlots.forEach(time => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "time-slot";

        button.textContent = time;

        if (unavailable.includes(time)) {

            button.classList.add("booked");

            button.disabled = true;

            button.textContent = time + " – Booked";
        }

        else {
            if (time === selectedTime) {
                button.classList.add("selected");
            }

            button.addEventListener("click", function () {

                selectedTime = time;

                renderTimeSlots();
                updateSummary();
            });
        }
        timeGrid.appendChild(button);
    });
}
function updateSummary() {
    const doctor = doctors[doctorSelect.value];

    doctorName.textContent = doctor.name;

    doctorSpecialty.textContent =
        doctor.specialty + " · " + doctor.experience;

    doctorImage.src = doctor.image;

    doctorPrice.textContent = doctor.price;

    workingHours.textContent = doctor.hours;

    selectedDateText.textContent = formatDate(selectedDate);

    selectedTimeText.textContent = selectedTime
        ? selectedTime + " – " + getEndTime(selectedTime)
        : "Please select a time";

    confirmBtn.disabled = !selectedTime;
}

function getEndTime(time) {
    const [hours, minutes] = time.split(":").map(Number);

    const date = new Date();

    date.setHours(hours, minutes + 30);

    return date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    });
}

doctorSelect.addEventListener("change", function () {

    selectedTime = null;

    renderTimeSlots();
    updateSummary();
});

prevWeekBtn.addEventListener("click", function () {

    currentWeekStart.setDate(currentWeekStart.getDate() - 7);

    selectedDate = new Date(currentWeekStart);
    selectedTime = null;

    renderCalendar();
    renderTimeSlots();
    updateSummary();
});

nextWeekBtn.addEventListener("click", function () {

    currentWeekStart.setDate(currentWeekStart.getDate() + 7);

    selectedDate = new Date(currentWeekStart);
    selectedTime = null;

    renderCalendar();
    renderTimeSlots();
    updateSummary();
});

confirmBtn.addEventListener("click", function () {
    if (!selectedTime) {
        alert("Please select an available time.");
        return;
    }

    const doctor = doctors[doctorSelect.value];
    confirmationMessage.textContent =
        "Your appointment with " +
        doctor.name +
        " on " +
        formatDate(selectedDate) +
        " at " +
        selectedTime +
        " has been confirmed.";
    confirmationModal.classList.add("show");
    document.getElementById("step3").classList.add("active");
});

closeModalBtn.addEventListener("click", function () {
    confirmationModal.classList.remove("show");
});

confirmationModal.addEventListener("click", function (event) {
    if (event.target === confirmationModal) {

        confirmationModal.classList.remove("show");

    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {

        confirmationModal.classList.remove("show");

    }
});

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menuToggle");

menuToggle.addEventListener("click", function () {

    sidebar.classList.toggle("open");

});

document.addEventListener("click", function (event) {
    if (
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        sidebar.classList.remove("open");

    }
});

const signOutBtn = document.getElementById("signOutBtn");

signOutBtn.addEventListener("click", function (event) {
    event.preventDefault();
    if (confirm("Are you sure you want to sign out?")) {
        alert("Sign out functionality will be connected later.");
    }
});

renderCalendar();
renderTimeSlots();
updateSummary();