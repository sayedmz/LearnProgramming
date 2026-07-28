const btnLogin = document.getElementById("btnLogin");
const btnRegister = document.getElementById("goRegister");
const emailInput = document.getElementById("logEmail");
const passInput = document.getElementById("logPass");
const msgBox = document.getElementById("logMsg");

// regex
const emailRegex = /^[A-Z][a-zA-Z]+[0-9]+@[a-zA-Z]+\.[a-zA-Z]+$/;
const passRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;

/* go register */
btnRegister.addEventListener("click", function () {
  window.location.href = "../Auth/register.html";
});

btnLogin.addEventListener("click", function () {
  const email = emailInput.value.trim();
  const pass = passInput.value;

  if (!email) {
    msgBox.textContent = "❌ Email is empty.";
    return;
  }

  if (!emailRegex.test(email)) {
    msgBox.textContent = "❌ Email format is wrong example : aaa998@aaa.com.";
    return;
  }

  if (!pass) {
    msgBox.textContent = "❌ Password is empty.";
    return;
  }

  if (!passRegex.test(pass)) {
    msgBox.textContent =
      "❌ Weak password! Use 8+ chars with upper, lower, number & symbol.";
    return;
  }

  msgBox.textContent = "✅ Login success! Redirecting...";

  setTimeout(function () {
    window.location.href = "../Dashboard/dashboard.html";
  }, 700);
});
