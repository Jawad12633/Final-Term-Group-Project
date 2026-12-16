const form = document.getElementById("admissionForm");

form.addEventListener("submit", function(event) {

event.preventDefault();

const name = document.getElementById("name").value.trim();
const email = document.getElementById("email").value.trim();
const mobile = document.getElementById("mobile").value.trim();
const program = document.getElementById("program").value;
const description = document.getElementById("description").value.trim();

const message = document.getElementById("message");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const mobilePattern = /^\+?[0-9]{10,15}$/;

if (!name || !email || !mobile || !program || !description) {
message.style.color = "red";
message.textContent = "Please fill in all required fields.";
return;
}

if (!emailPattern.test(email)) {
message.style.color = "red";
message.textContent = "Please enter a valid email address.";
return;
}

if (!mobilePattern.test(mobile)) {
message.style.color = "red";
message.textContent = "Please enter a valid mobile number.";
return;
}

message.style.color = "green";
message.textContent = "Your inquiry has been submitted successfully!";

form.reset();

});