const bookingModal = document.getElementById("bookingModal");
const bookVisitBtn = document.getElementById("bookVisitBtn");
const sidebarBookBtn = document.getElementById("sidebarBookBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const bookingForm = document.getElementById("bookingForm");

const PATIENT_NAME = "Olivia Martin";

function openBookingModal(){
    bookingModal.classList.add("show");
}

function closeBookingModal(){
    bookingModal.classList.remove("show");
}

bookVisitBtn.addEventListener("click", openBookingModal);

sidebarBookBtn.addEventListener("click", function(event) {
    event.preventDefault();
    openBookingModal();
});

closeModalBtn.addEventListener("click", closeBookingModal);

bookingModal.addEventListener("click", function(event) {
    if(event.target === bookingModal){
        closeBookingModal();
    }
});

document.addEventListener("keydown", function (event) {
    if(event.key === "Escape"){
        closeBookingModal();
    }
});

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("visitDate").value;
    const time = document.getElementById("visitTime").value;
    const visitType = document.getElementById("visitType").value;

    if(!doctor || !date || !time || !visitType){
        alert("Please fill in all fields.");
        return;
    }

    if(time < "09:00" || time > "15:30"){
        alert("Please choose a time between 09:00 and 15:30.");
        return;
    }

    if(getBookedTimes(doctor, date).includes(time)){
        alert("This time is already booked. Please choose another time.");
        return;
    }

    addReservation({
        patient: PATIENT_NAME,
        doctor: doctor,
        date: date,
        start: time,
        cost: DOCTOR_COSTS[doctor] || 100,
        visitType: visitType,
        source: "patient"
    });

    alert(
        "Your visit request has been submitted!\n\n" +
        "Doctor: " + doctor + "\n" +
        "Date: " + date + "\n" +
        "Time: " + time + "\n" +
        "Visit type: " + visitType
    );

    bookingForm.reset();
    closeBookingModal();
});

const sidebar = document.querySelector(".sidebar");
const menuToggle = document.getElementById("menuToggle");

menuToggle.addEventListener("click", function(){
    sidebar.classList.toggle("open");
});

document.addEventListener("click", function (event) {
    if(
        sidebar.classList.contains("open") &&
        !sidebar.contains(event.target) &&
        !menuToggle.contains(event.target)
    ){
        sidebar.classList.remove("open");
    }
});

const signOutBtn = document.getElementById("signOutBtn");

signOutBtn.addEventListener("click", function (event) {
    event.preventDefault();

    const confirmSignOut = confirm("Are you sure you want to sign out?");

    if (confirmSignOut) {
        localStorage.removeItem("loggedInPatient");
        window.location.href = "patient_login.html";
    }
});