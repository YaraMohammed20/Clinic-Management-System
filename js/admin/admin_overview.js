
document.addEventListener("DOMContentLoaded", function () {
    const savedReservations =
        JSON.parse(localStorage.getItem("carewellReservations")) || [];

    const table = document.getElementById("reservationsTable");
    const count = document.getElementById("reservationCount");

    savedReservations.slice().reverse().forEach(function (reservation) {
        const row = document.createElement("tr");

        const values = [
            reservation.time,
            reservation.patient.split(" · ")[0],
            reservation.doctor.split(" · ")[0],
            "Consultation",
            reservation.cost + "$",
            "Confirmed"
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

    if (savedReservations.length) {
        count.textContent =
            Number(count.textContent) + savedReservations.length;
    }
});
