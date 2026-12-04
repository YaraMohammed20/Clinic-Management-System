document.addEventListener("DOMContentLoaded", function () {

    const created = loadReservations().filter(function (reservation) {
        return reservation.source;
    });

    const table = document.getElementById("reservationsTable");
    const count = document.getElementById("reservationCount");

    created.slice().reverse().forEach(function (reservation) {
        const row = document.createElement("tr");

        const values = [
            reservation.start + " – " + reservation.end,
            reservation.patient,
            reservation.doctor,
            reservation.visitType || "Consultation",
            reservation.cost + "$",
            reservation.status
        ];

        values.forEach(function (value, index) {
            const cell = document.createElement("td");

            if (index === 5) {
                const status = document.createElement("span");
                status.className = "status";
                status.textContent = value;
                cell.appendChild(status);
            } else {
                cell.textContent = value;
            }

            row.appendChild(cell);
        });

        table.prepend(row);
    });

    if (created.length) {
        count.textContent = Number(count.textContent) + created.length;
    }
});