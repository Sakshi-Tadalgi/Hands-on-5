var form = document.getElementById("registrationForm");

var fullName = document.getElementById("fullName");
var email = document.getElementById("email");
var password = document.getElementById("password");
var confirmPassword = document.getElementById("confirmPassword");

var nameError = document.getElementById("nameError");
var emailError = document.getElementById("emailError");
var passwordError = document.getElementById("passwordError");
var confirmError = document.getElementById("confirmError");
var successMessage = document.getElementById("successMessage");
var strength = document.getElementById("strength");

document.getElementById("togglePassword").addEventListener("click", function () {
  if (password.type === "password") {
    password.type = "text";
    this.innerText = "Hide";
  } else {
    password.type = "password";
    this.innerText = "Show";
  }
});

function validateName() {
  var name = fullName.value.trim();
  var regex = /^[A-Za-z ]{3,}$/;
  if (!regex.test(name)) {
    nameError.innerText = "Enter at least 3 letters (alphabets only)";
    fullName.classList.add("invalid");
    fullName.classList.remove("valid");
    return false;
  } else {
    nameError.innerText = "";
    fullName.classList.remove("invalid");
    fullName.classList.add("valid");
    return true;
  }
}

function validateEmail() {
  var emailVal = email.value.trim();
  var regex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!regex.test(emailVal)) {
    emailError.innerText = "Enter a valid email (e.g., name@example.com)";
    email.classList.add("invalid");
    email.classList.remove("valid");
    return false;
  } else {
    emailError.innerText = "";
    email.classList.remove("invalid");
    email.classList.add("valid");
    return true;
  }
}

function validatePassword() {
  var pass = password.value;
  var regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if (!regex.test(pass)) {
    passwordError.innerText = "Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char";
    password.classList.add("invalid");
    password.classList.remove("valid");
    strength.innerText = "Strength: Weak";
    strength.style.color = "red";
    return false;
  } else {
    passwordError.innerText = "";
    password.classList.remove("invalid");
    password.classList.add("valid");

    // Strength indicator
    if (pass.length >= 12) {
      strength.innerText = "Strength: Strong";
      strength.style.color = "green";
    } else {
      strength.innerText = "Strength: Medium";
      strength.style.color = "orange";
    }
    return true;
  }
}

function validateConfirmPassword() {
  if (confirmPassword.value !== password.value || confirmPassword.value === "") {
    confirmError.innerText = "Passwords do not match";
    confirmPassword.classList.add("invalid");
    confirmPassword.classList.remove("valid");
    return false;
  } else {
    confirmError.innerText = "";
    confirmPassword.classList.remove("invalid");
    confirmPassword.classList.add("valid");
    return true;
  }
}

// Real-time validation
fullName.addEventListener("input", validateName);
email.addEventListener("input", validateEmail);
password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validateConfirmPassword);

// On form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  var validName = validateName();
  var validEmail = validateEmail();
  var validPass = validatePassword();
  var validConfirm = validateConfirmPassword();

  if (validName && validEmail && validPass && validConfirm) {
    successMessage.innerText = "Form Submitted Successfully!";
    form.reset();
    document.querySelectorAll("input").forEach(function (input) {
      input.classList.remove("valid");
    });
    strength.innerText = "";
  } else {
    successMessage.innerText = "";
  }
});