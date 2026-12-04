const initialReservations = [
    {
        id: "RS-1284",
        patient: "Olivia Martin",
        doctor: "Dr. Sarah Wilson",
        date: "2025-07-21",
        start: "09:00",
        end: "10:00",
        status: "Confirmed",
        cost: 100
    },
    {
        id: "RS-1283",
        patient: "Noah Anderson",
        doctor: "Dr. James Carter",
        date: "2025-07-21",
        start: "09:30",
        end: "10:30",
        status: "Checked in",
        cost: 100
    },
    {
        id: "RS-1282",
        patient: "Emma Thompson",
        doctor: "Dr. Emily Chen",
        date: "2025-07-22",
        start: "10:00",
        end: "10:30",
        status: "Confirmed",
        cost: 100
    },
    {
        id: "RS-1281",
        patient: "Liam Robinson",
        doctor: "Dr. Sarah Wilson",
        date: "2025-07-23",
        start: "11:00",
        end: "11:30",
        status: "Confirmed",
        cost: 100
    },
    {
        id: "RS-1280",
        patient: "Sophia Patel",
        doctor: "Dr. James Carter",
        date: "2025-07-24",
        start: "14:00",
        end: "16:00",
        status: "Confirmed",
        cost: 100
    },
    {
        id: "RS-1279",
        patient: "William Scott",
        doctor: "Dr. Emily Chen",
        date: "2025-07-25",
        start: "10:30",
        end: "11:00",
        status: "Confirmed",
        cost: 100
    }
];

const extraPatients = [
    "Olivia Martin",
    "Noah Anderson",
    "Emma Thompson",
    "Liam Robinson",
    "Sophia Patel",
    "William Scott"
];

const extraDoctors = [
    "Dr. Sarah Wilson",
    "Dr. James Carter",
    "Dr. Emily Chen"
];

const extraStatuses = [
    "Confirmed",
    "Checked in",
    "Completed"
];

const extraReservations = [];

for (let i = 7; i <= 32; i++) {

    const day = 21 + ((i - 7) % 5);

    const date = `2025-07-${String(day).padStart(2, "0")}`;

    const startHour = 9 + ((i - 7) % 6);

    const startTime = `${String(startHour).padStart(2, "0")}:00`;

    const endTime = `${String(startHour + 1).padStart(2, "0")}:00`;

    extraReservations.push({
        id: `RS-${1285 - i}`,
        patient: extraPatients[(i - 7) % extraPatients.length],
        doctor: extraDoctors[(i - 7) % extraDoctors.length],
        date: date,
        start: startTime,
        end: endTime,
        status: extraStatuses[(i - 7) % extraStatuses.length],
        cost: 100
    });
}

let reservations;

try {
    reservations = JSON.parse(localStorage.getItem("carewellReservations"));
} catch (error) {
    reservations = null;
}

if (!Array.isArray(reservations)) {
    reservations = [];
}

reservations = reservations.filter(
    item => item && item.id && item.start && item.end && item.status
);

if (!localStorage.getItem("carewellSeeded")) {
    reservations = [
        ...reservations,
        ...initialReservations,
        ...extraReservations
    ];
    localStorage.setItem("carewellSeeded", "1");
}

const seenIds = new Set();
reservations = reservations.filter(
    item => !seenIds.has(item.id) && seenIds.add(item.id)
);

saveData();

function saveData() {
    localStorage.setItem(
        "carewellReservations",
        JSON.stringify(reservations)
    );
}

const tableBody = document.getElementById("reservationsTableBody");

const doctorFilter = document.getElementById("doctorFilter");
const patientFilter = document.getElementById("patientFilter");

const dateFrom = document.getElementById("dateFrom");
const dateTo = document.getElementById("dateTo");

const applyFiltersBtn = document.getElementById("applyFiltersBtn");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");

const reservationCount = document.getElementById("reservationCount");

const paginationInfo = document.getElementById("paginationInfo");

const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");

const createReservationBtn =
    document.getElementById("createReservationBtn");

const reservationModal =
    document.getElementById("reservationModal");

const reservationForm =
    document.getElementById("reservationForm");

const modalTitle =
    document.getElementById("modalTitle");

const modalPatient =
    document.getElementById("modalPatient");

const modalDoctor =
    document.getElementById("modalDoctor");

const modalDate =
    document.getElementById("modalDate");

const modalStart =
    document.getElementById("modalStart");

const modalEnd =
    document.getElementById("modalEnd");

const modalStatus =
    document.getElementById("modalStatus");

const modalCost =
    document.getElementById("modalCost");

const modalClose =
    document.getElementById("modalClose");

const modalCancel =
    document.getElementById("modalCancel");

const confirmModal =
    document.getElementById("confirmModal");

const confirmClose =
    document.getElementById("confirmClose");

const keepReservationBtn =
    document.getElementById("keepReservationBtn");

const confirmCancelBtn =
    document.getElementById("confirmCancelBtn");

const viewModal =
    document.getElementById("viewModal");

const viewModalBody =
    document.getElementById("viewModalBody");

const viewModalClose =
    document.getElementById("viewModalClose");

const viewModalDone =
    document.getElementById("viewModalDone");

let currentPage = 1;

const rowsPerPage = 6;

let filteredReservations = [...reservations];

let editingReservationId = null;

let reservationToCancel = null;

function formatDate(dateString) {

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short"
    });
}

function formatFullDate(dateString) {

    const date = new Date(dateString + "T00:00:00");

    return date.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });
}

function getStatusClass(status) {
    return status.toLowerCase().replace(/\s+/g, "-");
}

function renderTable() {

    tableBody.innerHTML = "";

    const startIndex = (currentPage - 1) * rowsPerPage;

    const endIndex = startIndex + rowsPerPage;

    const pageReservations =
        filteredReservations.slice(startIndex, endIndex);

    pageReservations.forEach(reservation => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <span class="reservation-id">
                    #${reservation.id}
                </span>
            </td>

            <td>${reservation.patient}</td>
            <td>${reservation.doctor}</td>

            <td>
                ${formatDate(reservation.date)}
                · ${reservation.start}
                : - ${reservation.end}
            </td>

            <td>
                <span class="status ${getStatusClass(reservation.status)}">
                    ${reservation.status}
                </span>
            </td>

            <td>
                <div class="action-links">

                    <button
                        class="view-action"
                        data-id="${reservation.id}">
                        View
                    </button>

                    <button
                        class="edit-action"
                        data-id="${reservation.id}">
                        Edit
                    </button>

                    <button
                        class="cancel-action"
                        data-id="${reservation.id}"
                        ${reservation.status === "Cancelled" ? "disabled" : ""}>
                        Cancel
                    </button>
                </div>
            </td>

            <td>
                <span class="cost">
                    ${reservation.cost}$
                </span>
            </td>
        `;
        tableBody.appendChild(row);
    });

    updatePagination();
    updateCount();
}

function updatePagination() {

    const total = filteredReservations.length;

    const totalPages = Math.ceil(total / rowsPerPage);

    const start = total === 0
        ? 0
        : (currentPage - 1) * rowsPerPage + 1;

    const end = Math.min(
        currentPage * rowsPerPage,
        total
    );

    paginationInfo.textContent =
        `Showing ${start}-${end} of ${total} matching reservations`;

    previousBtn.disabled = currentPage <= 1;

    nextBtn.disabled = currentPage >= totalPages;

    previousBtn.onclick = function () {
        if (currentPage > 1) {
            currentPage--;
            renderTable();
        }
    };

    nextBtn.onclick = function () {
        if (currentPage < totalPages) {
            currentPage++;
            renderTable();
        }
    };
}

function updateCount() {
    reservationCount.textContent =
        filteredReservations.length.toLocaleString();
}

applyFiltersBtn.addEventListener("click", function () {

    const doctor = doctorFilter.value;

    const patient = patientFilter.value;

    const from = dateFrom.value;

    const to = dateTo.value;

    filteredReservations = reservations.filter(reservation => {

        const matchesDoctor =
            !doctor || reservation.doctor === doctor;

        const matchesPatient =
            !patient || reservation.patient === patient;

        const matchesFrom =
            !from || reservation.date >= from;

        const matchesTo =
            !to || reservation.date <= to;

        return (
            matchesDoctor &&
            matchesPatient &&
            matchesFrom &&
            matchesTo
        );
    });

    currentPage = 1;
    renderTable();
});

resetFiltersBtn.addEventListener("click", function () {
    doctorFilter.value = "";
    patientFilter.value = "";
    dateFrom.value = "";
    dateTo.value = "";
    filteredReservations = [...reservations];
    currentPage = 1;
    renderTable();
});

function openModal(modal) {
    modal.classList.add("show");
}

function closeModal(modal) {
    modal.classList.remove("show");
}

function closeReservationModal() {
    closeModal(reservationModal);
    reservationForm.reset();
    editingReservationId = null;
}

createReservationBtn.addEventListener("click", function () {
    editingReservationId = null;
    modalTitle.textContent = "Create reservation";
    reservationForm.reset();
    modalStatus.value = "Confirmed";
    openModal(reservationModal);
});

function editReservation(id) {

    const reservation = reservations.find(
        item => item.id === id
    );

    if (!reservation) return;

    editingReservationId = id;

    modalTitle.textContent = "Edit reservation";

    modalPatient.value = reservation.patient;
    modalDoctor.value = reservation.doctor;
    modalDate.value = reservation.date;
    modalStart.value = reservation.start;
    modalEnd.value = reservation.end;
    modalStatus.value = reservation.status;
    modalCost.value = reservation.cost;
    openModal(reservationModal);
}

reservationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const reservationData = {
        patient: modalPatient.value.trim(),
        doctor: modalDoctor.value,
        date: modalDate.value,
        start: modalStart.value,
        end: modalEnd.value,
        status: modalStatus.value,
        cost: Number(modalCost.value)
    };

    if (reservationData.end <= reservationData.start) {
        alert("End time must be after start time.");
        return;
    }

    if (editingReservationId) {
        const index = reservations.findIndex(
            item => item.id === editingReservationId
        );
        if (index !== -1) {
            reservations[index] = {
                ...reservations[index],
                ...reservationData
            };
        }
    }
    else {
        const newId = `RS-${Date.now().toString().slice(-6)}`;
        reservations.unshift({
            id: newId,
            ...reservationData
        });
    }

    saveData();

    applyCurrentFilters();

    closeReservationModal();

    alert("Reservation saved successfully!");
});

function applyCurrentFilters() {

    const doctor = doctorFilter.value;

    const patient = patientFilter.value;

    const from = dateFrom.value;

    const to = dateTo.value;

    filteredReservations = reservations.filter(reservation => {
        return (
            (!doctor || reservation.doctor === doctor) &&
            (!patient || reservation.patient === patient) &&
            (!from || reservation.date >= from) &&
            (!to || reservation.date <= to)
        );
    });
    currentPage = 1;
    renderTable();
}

function viewReservation(id) {
    const reservation = reservations.find(
        item => item.id === id
    );

    if (!reservation) return;

    viewModalBody.innerHTML = `
        <div class="view-detail">
            <span>Reservation ID</span>
            <span>#${reservation.id}</span>
        </div>

        <div class="view-detail">
            <span>Patient</span>
            <span>${reservation.patient}</span>
        </div>

        <div class="view-detail">
            <span>Doctor</span>
            <span>${reservation.doctor}</span>
        </div>

        <div class="view-detail">
            <span>Date</span>
            <span>${formatFullDate(reservation.date)}</span>
        </div>

        <div class="view-detail">
            <span>Time</span>
            <span>${reservation.start} - ${reservation.end}</span>
        </div>

        <div class="view-detail">
            <span>Status</span>
            <span>${reservation.status}</span>
        </div>

        <div class="view-detail">
            <span>Cost</span>
            <span>${reservation.cost}$</span>
        </div>
    `;

    openModal(viewModal);
}

function requestCancel(id) {
    reservationToCancel = id;
    openModal(confirmModal);
}

confirmCancelBtn.addEventListener("click", function () {
    if (!reservationToCancel) return;

    const reservation = reservations.find(
        item => item.id === reservationToCancel
    );

    if (reservation) {
        reservation.status = "Cancelled";
        saveData();
    }

    reservationToCancel = null;

    closeModal(confirmModal);

    applyCurrentFilters();

});

tableBody.addEventListener("click", function (event) {

    const button = event.target.closest("button");

    if (!button) return;

    const id = button.dataset.id;

    if (button.classList.contains("view-action")) {
        viewReservation(id);
    }

    if (button.classList.contains("edit-action")) {
        editReservation(id);
    }

    if (button.classList.contains("cancel-action")) {
        if (!button.disabled) {
            requestCancel(id);
        }
    }
});

modalClose.addEventListener("click", closeReservationModal);

modalCancel.addEventListener("click", closeReservationModal);

confirmClose.addEventListener("click", function () {
    closeModal(confirmModal);
});

keepReservationBtn.addEventListener("click", function () {
    reservationToCancel = null;
    closeModal(confirmModal);
});

viewModalClose.addEventListener("click", function () {
    closeModal(viewModal);
});

viewModalDone.addEventListener("click", function () {
    closeModal(viewModal);
});

document.querySelectorAll(".modal-overlay").forEach(modal => {
    modal.addEventListener("click", function (event) {
        if (event.target === modal) {
            closeModal(modal);
        }
    });
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal-overlay").forEach(modal => {
            closeModal(modal);
        });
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

document.getElementById("signOutBtn").addEventListener(
    "click",

    function (event) {
        event.preventDefault();
        if (confirm("Are you sure you want to sign out?")) {
            alert("Sign out functionality will be connected later.");
        }
    }
);
renderTable();