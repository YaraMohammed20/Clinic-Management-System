
document.addEventListener("DOMContentLoaded", function () {

    // Load created reservations
    const created = loadReservations().filter(function (reservation) {
        return reservation.source;
    });

    const table = document.getElementById("reservationsTable");
    const count = document.getElementById("reservationCount");

    // Display created reservations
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

    // Update reservation count
    if (created.length) {
        count.textContent = Number(count.textContent) + created.length;
    }

    // Sidebar menu
    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");

    menuToggle.addEventListener("click", function (event) {

        event.stopPropagation();

        const isOpen = sidebar.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close sidebar when clicking outside
    document.addEventListener("click", function (event) {

        if (
            sidebar.classList.contains("open") &&
            !sidebar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            sidebar.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

    // Close sidebar after selecting a link
    sidebar.querySelectorAll(".side-nav a").forEach(function (link) {

        link.addEventListener("click", function () {

            sidebar.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

});
