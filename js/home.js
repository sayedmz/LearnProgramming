//quiz
const quizItems = document.querySelectorAll(".quiz-item");

quizItems.forEach((item) => {
  const options = item.querySelectorAll(".quiz-option");
  const result = item.querySelector(".quizP");

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const Correct = option.getAttribute("data-correct") === "true";

      result.textContent = Correct
        ? "✅ Correct!✅✅✅"
        : "❌❌❌ Not correct. Try again.❌❌";
      result.style.color = Correct ? "green" : "red";
    });
  });
});
//to ....... login amd sinup   (a herf.....)
const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const createAc = document.getElementById("createAccountBtn");

if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    window.location.href = "/Dashboard/dashboard.html";
  });
}

if (signupBtn) {
  signupBtn.addEventListener("click", () => {
    window.location.href = "/Auth/register.html";
  });
}

if (createAc) {
  createAc.addEventListener("click", () => {
    window.location.href = "/Auth/register.html";
  });
}
