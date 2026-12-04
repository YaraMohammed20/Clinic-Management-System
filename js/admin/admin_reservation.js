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

    const demoBooked = ["09:00", "10:00", "10:30"];

    function getDoctorName() {
        return doctorSelect.value.split(" · ")[0];
    }

    function getPatientName() {
        return patientSelect.value.split(" · ")[0];
    }

    function getUnavailableTimes() {
        if (!selectedDate) return demoBooked;

        return demoBooked.concat(
            getBookedTimes(getDoctorName(), toISODate(selectedDate))
        );
    }

    function updateSummary() {
        const doctor = doctorSelect.value;
        const specialty = doctor.split(" · ")[1] || "";

        document.getElementById("summaryPatient").textContent =
            getPatientName();

        document.getElementById("summaryDoctor").textContent =
            getDoctorName();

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

                selectedDateInput.value = toISODate(date);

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

        const unavailable = getUnavailableTimes();

        if (unavailable.includes(selectedTimeInput.value)) {
            selectedTimeInput.value = "";
        }

        times.forEach(function (time) {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "time-option";
            button.textContent = time;

            button.disabled = unavailable.includes(time);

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

    doctorSelect.addEventListener("change", function () {
        renderTimes();
        updateSummary();
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!selectedDateInput.value || !selectedTimeInput.value) {
            alert("Please select an appointment date and available time.");
            return;
        }

        addReservation({
            patient: getPatientName(),
            doctor: getDoctorName(),
            date: selectedDateInput.value,
            start: selectedTimeInput.value,
            cost: Number(doctorSelect.selectedOptions[0].dataset.cost),
            source: "admin"
        });

        alert("Reservation created successfully!");

        window.location.href = "admin_overview.html";
    });

    renderDates();
    renderTimes();
    updateSummary();
});