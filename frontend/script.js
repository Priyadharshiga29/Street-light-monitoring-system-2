const form = document.getElementById("complaintForm");
const successBox = document.getElementById("successBox");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const data = {
    name: name.value,
    street: street.value,
    area: area.value,
    lat: lat.value,
    lng: lng.value,
    issue: issue.value
  };

  localStorage.setItem("complaint", JSON.stringify(data));

  form.style.display = "none";
  successBox.style.display = "block";
});
