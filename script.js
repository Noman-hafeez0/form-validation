const form = document.getElementById("registrationForm");
var username;

function validateName() {
  const nameInput = document.querySelector(".name");
  const name = nameInput.value.trim();
  const msgss = document.getElementById("messages");
  username =name;
  if (name.length < 3) {
    msgss.textContent = "Name must be at least 3 characters.";
    setInvalid(nameInput);
    return false;
  } else if (name.charAt(0) !== name.charAt(0).toUpperCase()) {
    msgss.textContent = "First letter must be uppercase.";
    setInvalid(nameInput);
    return false;
  }

  msgss.textContent = "";
  setValid(nameInput);
  return true;
}

function validateEmail() {
  const emailInput = document.querySelector("#email");
  const emailValue = emailInput.value.trim();
  const msgs = document.getElementsByClassName("msg-email")[0];
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const checking = /@mail\.com$/i;

  if (!pattern.test(emailValue)) {
    msgs.textContent = "Enter a valid email address.";
    setInvalid(emailInput);
    return false;
  }

  if (!checking.test(emailValue)) {
    msgs.textContent = "Only @mail.com is supported.";
    setInvalid(emailInput);
    return false;
  }

  msgs.textContent = "";
  setValid(emailInput);
  return true;
}

function validatePassword() {
  const passwordInput = document.querySelector("#fpassword");
  const password = passwordInput.value.trim();
  const msg = document.getElementsByClassName("msg_pass")[0];

  let strength = 0;
  if (password.length >= 8) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) strength++;
  if (/[@#$%&*!~]/.test(password)) strength++;

  if (password.length === 0) {
    msg.style.color = "red";
    msg.textContent = "Password is required.";
    setInvalid(passwordInput);
    return false;
  } else if (strength <= 1) {
    msg.style.color = "red";
    msg.textContent = "Weak password.";
    setInvalid(passwordInput);
    return false;
  } else if (strength === 2 || strength === 3) {
    msg.style.color = "orange";
    msg.textContent = "Medium strength password.";
    setValid(passwordInput);
    return true;
  } else {
    msg.style.color = "green";
    msg.textContent = "Strong password!";
    setValid(passwordInput);
    return true;
  }
}

function confirmPassword() {
  const pass = document.querySelector("#fpassword").value.trim();
  const cpassInput = document.querySelector("#cpassword");
  const cpass = cpassInput.value.trim();
  const msgs = document.querySelector(".msg_cpass");

  if (pass === cpass && pass.length > 0) {
    msgs.textContent = "";
    setValid(cpassInput);
    return true;
  }
  msgs.textContent = "Passwords do not match.";
  setInvalid(cpassInput);
  return false;
}

function setValid(element) {
  element.classList.add("valid");
  element.classList.remove("invalid");
}

function setInvalid(element) {
  element.classList.add("invalid");
  element.classList.remove("valid");
}


function validateCnic(){
  const cnic = document.querySelector("#cnic");
  const cnicvalue = cnic.value.trim();
  const msg = document.querySelector(".msg_cnic");

  const pattern = /^\d{5}-\d{7}-\d{1}$/; 

  if(!pattern.test(cnicvalue)){
    msg.textContent = "Enter a Valid CNIC";
    setInvalid(cnic);
    return false;
  }
  msg.textContent ="";
  setValid(cnic);
  return true;
}



// attach event listeners
document.querySelector(".name").addEventListener("input", validateName);
document.querySelector("#email").addEventListener("input", validateEmail);
document
  .querySelector("#fpassword")
  .addEventListener("input", validatePassword);
document.querySelector("#cpassword").addEventListener("input", confirmPassword);
document.querySelector("#cnic").addEventListener('input', validateCnic)


form.addEventListener("submit", function (event) {
  event.preventDefault();
  let valid =
    validateName() &&
    validateEmail() &&
    validatePassword() &&
    confirmPassword() &&
    validateCnic();

  if (valid) {
    alert("Succesfully Signup as "+ username + "");
    form.reset();
    document
      .querySelectorAll("input")
      .forEach((input) => input.classList.remove("valid", "invalid"));
    document.querySelectorAll(".msg").forEach((msg) => (msg.textContent = ""));
  } else {
    alert("Please fix errors before submitting.");
  }
});
