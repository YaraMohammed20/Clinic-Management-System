const doctor = {
  name: "Dr. Sarah Wilson",
  field: "Cardiology",
  birth: "1987-06-18",
  joined: "2020-03-12",
  years: 12,
  cost: 100,
};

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

const form = $("#doctor-form");
const f = form.elements;

// Fill the form
f.name.value = doctor.name;
f.birth.value = doctor.birth;
f.joined.value = doctor.joined;
f.years.value = doctor.years;
f.field.value = doctor.field;
f.cost.value = doctor.cost;

// Calculated age
function updateAge() {
  f.age.value = f.birth.value ? ageOf(f.birth.value) + " years" : "";
}
f.birth.addEventListener("input", updateAge);
updateAge();

// Photo upload with preview
f.photo.addEventListener("change", () => {
  const file = f.photo.files[0];
  if (!file) return;

  const validType = /^image\/(jpeg|png)$/.test(file.type);
  if (!validType || file.size > 5 * 1024 * 1024) {
    toast("Use a JPG or PNG up to 5 MB");
    f.photo.value = "";
    return;
  }
  $("#avatar").innerHTML = `<img alt="" src="${URL.createObjectURL(file)}">`;
});

// Save changes
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!f.name.value.trim() || f.cost.value < 0) {
    toast("Enter a name and a valid cost");
    return;
  }

  Object.assign(doctor, {
    name: f.name.value,
    birth: f.birth.value,
    joined: f.joined.value,
    years: Number(f.years.value),
    field: f.field.value,
    cost: Number(f.cost.value),
  });

  $("#crumb").textContent = doctor.name;
  toast("Changes saved");
});

// Delete doctor
$("#delete").addEventListener("click", () => {
  if (confirm("Delete this doctor? Review upcoming reservations first.")) {
    toast("Doctor deleted");
  }
});

$("#signout").addEventListener("click", () => toast("Signed out"));