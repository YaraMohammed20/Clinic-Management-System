
document.addEventListener("DOMContentLoaded", function () {
    const dateGrid = document.getElementById("dateGrid");
    const timeGrid = document.getElementById("timeGrid");
    const monthLabel = document.getElementById("monthLabel");

    const selectedDateInput = document.getElementById("selectedDate");
    const selectedTimeInput = document.getElementById("selectedTime");

    const patientSelect = document.getElementById("patient");
    const doctorSelect = document.getElementById("doctor");
    const form = document.getElementById("reservationForm");

    let weekStart = new Date(2025, 6, 21);
    let selectedDate = null;

    const times = [
        "09:00", "09:30", "10:00", "10:30",
        "11:00", "11:30", "12:00", "12:30"
    ];

    const booked = ["09:00", "10:00", "10:30"];

    function updateSummary() {
        const patient = patientSelect.value;
        const doctor = doctorSelect.value;

        const doctorName = doctor.split(" · ")[0];
        const specialty = doctor.split(" · ")[1] || "";

        document.getElementById("summaryPatient").textContent =
            patient.split(" · ")[0];

        document.getElementById("summaryDoctor").textContent =
            doctorName;

        document.querySelector(".doctor-preview small").textContent =
            specialty;

        document.getElementById("summaryCost").textContent =
            doctorSelect.selectedOptions[0].dataset.cost + "$";

        document.getElementById("summaryDate").textContent = selectedDate
            ? selectedDate.toLocaleDateString("en-US", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric"
            })
            : "Select a date";

        document.getElementById("summaryTime").textContent =
            selectedTimeInput.value || "Select a time";
    }

    function renderDates() {
        dateGrid.innerHTML = "";

        monthLabel.textContent = weekStart.toLocaleDateString("en-US", {
            month: "long",
            year: "numeric"
        });

        for (let i = 0; i < 5; i++) {
            const date = new Date(weekStart);
            date.setDate(weekStart.getDate() + i);

            const button = document.createElement("button");
            button.type = "button";

            button.className = "date-option";

            if (
                selectedDate &&
                date.toDateString() === selectedDate.toDateString()
            ) {
                button.classList.add("selected");
            }

            button.innerHTML =
                "<span>" +
                date.toLocaleDateString("en-US", { weekday: "short" }) +
                "</span><strong>" + date.getDate() + "</strong>";

            button.addEventListener("click", function () {
                selectedDate = date;

                selectedDateInput.value =
                    date.toISOString().slice(0, 10);

                selectedTimeInput.value = "";

                renderDates();
                renderTimes();
                updateSummary();
            });

            dateGrid.appendChild(button);
        }
    }

    function renderTimes() {
        timeGrid.innerHTML = "";

        times.forEach(function (time) {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "time-option";
            button.textContent = time;

            button.disabled = booked.includes(time);

            if (selectedTimeInput.value === time) {
                button.classList.add("selected");
            }

            button.addEventListener("click", function () {
                selectedTimeInput.value = time;

                renderTimes();
                updateSummary();
            });

            timeGrid.appendChild(button);
        });
    }

    document.getElementById("previousWeek").addEventListener("click", function () {
        weekStart.setDate(weekStart.getDate() - 7);
        renderDates();
    });

    document.getElementById("nextWeek").addEventListener("click", function () {
        weekStart.setDate(weekStart.getDate() + 7);
        renderDates();
    });

    patientSelect.addEventListener("change", updateSummary);
    doctorSelect.addEventListener("change", updateSummary);

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!selectedDateInput.value || !selectedTimeInput.value) {
            alert("Please select an appointment date and available time.");
            return;
        }

        const reservations =
            JSON.parse(localStorage.getItem("carewellReservations")) || [];

        const reservation = {
            patient: patientSelect.value,
            doctor: doctorSelect.value,
            date: selectedDateInput.value,
            time: selectedTimeInput.value + " – " +
                addThirtyMinutes(selectedTimeInput.value),
            cost: doctorSelect.selectedOptions[0].dataset.cost
        };

        reservations.push(reservation);

        localStorage.setItem(
            "carewellReservations",
            JSON.stringify(reservations)
        );

        alert("Reservation created successfully!");

        window.location.href = "admin_overview.html";
    });

    function addThirtyMinutes(time) {
        const parts = time.split(":").map(Number);

        const total = parts[0] * 60 + parts[1] + 30;

        return String(Math.floor(total / 60)).padStart(2, "0") +
            ":" +
            String(total % 60).padStart(2, "0");
    }

    renderDates();
    renderTimes();
    updateSummary();
});
