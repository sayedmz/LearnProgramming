var btnRegister = document.getElementById("btnRegister");
var btnLogin = document.getElementById("goLogin");

var nameInput = document.getElementById("regName");
var emailInput = document.getElementById("regEmail");
var passInput = document.getElementById("regPass");
var genderInput = document.getElementById("regGender");
var dobInput = document.getElementById("regDob");
var aboutInput = document.getElementById("regAbout");
var countryInput = document.getElementById("regCountry");
var msgBox = document.getElementById("regMsg");

// regex
const emailRegex = /^[A-Z][a-zA-Z]+[0-9]+@[a-zA-Z]+\.[a-zA-Z]+$/;
var passRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

/* gotologin */
btnLogin.onclick = function () {
  window.location.href = "../Auth/login.html";
};

/* REGISTER */
btnRegister.onclick = function () {
  var name = nameInput.value.trim();
  var email = emailInput.value.trim();
  var pass = passInput.value;
  var gender = genderInput.value;
  var dob = dobInput.value;
  var about = aboutInput.value.trim();
  var country = countryInput.value;

  if (name === "") {
    msgBox.textContent = "❌ Name is empty.";
    return;
  } else if (email === "") {
    msgBox.textContent = "❌ Email is empty.";
    return;
  } else if (!emailRegex.test(email)) {
    msgBox.textContent = "❌ Email format is wrong ex : Aaa998@aaa.com.";
    return;
  } else if (pass === "") {
    msgBox.textContent = "❌ Password is empty.";
    return;
  } else if (!passRegex.test(pass)) {
    msgBox.textContent =
      "❌ Weak password! Use 8+ chars with upper, lower, number & symbol.";
    return;
  } else if (gender === "") {
    msgBox.textContent = "❌ Choose gender.";
    return;
  } else if (dob === "") {
    msgBox.textContent = "❌ Choose birth date.";
    return;
  } else if (about === "") {
    msgBox.textContent = "❌ About me is empty.";
    return;
  } else if (country === "") {
    msgBox.textContent = "❌ Choose country.";
    return;
  }

  msgBox.textContent = "✅ Register OK! Redirecting...";

  setTimeout(function () {
    window.location.href = "../Dashboard/dashboard.html";
  }, 700);
};
