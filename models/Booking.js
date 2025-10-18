const name = document.getElementById("name").value;
const date = document.getElementById("date").value;
const time = document.getElementById("time").value;

// Simple validation
if (!name || !date || !time) {
  alert("Please fill in all fields.");
  return;
}
