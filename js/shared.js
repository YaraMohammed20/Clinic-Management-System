const RESERVATIONS_KEY = "carewellReservations";

const DOCTOR_COSTS = {
    "Dr. Sarah Wilson": 100,
    "Dr. James Carter": 120,
    "Dr. Emily Chen": 90
};

function loadReservations() {
    try {
        const data = JSON.parse(localStorage.getItem(RESERVATIONS_KEY));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        return [];
    }
}

function saveReservations(list) {
    localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(list));
}

function toISODate(date) {
    return date.getFullYear() + "-" +
        String(date.getMonth() + 1).padStart(2, "0") + "-" +
        String(date.getDate()).padStart(2, "0");
}

function addMinutes(time, minutes) {
    const parts = time.split(":").map(Number);
    const total = parts[0] * 60 + parts[1] + minutes;
    return String(Math.floor(total / 60)).padStart(2, "0") + ":" +
        String(total % 60).padStart(2, "0");
}

function getBookedTimes(doctorName, isoDate) {
    return loadReservations()
        .filter(function (r) {
            return r.doctor === doctorName &&
                r.date === isoDate &&
                r.status !== "Cancelled";
        })
        .map(function (r) { return r.start; });
}

function addReservation(data) {
    const list = loadReservations();

    const reservation = Object.assign({
        id: "RS-" + Date.now().toString().slice(-6),
        status: "Confirmed",
        end: addMinutes(data.start, 30)
    }, data);

    list.unshift(reservation);
    saveReservations(list);

    return reservation;
}