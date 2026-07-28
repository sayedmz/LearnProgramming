const subMenus = document.querySelectorAll(".sub-menu");
const btns = document.querySelectorAll(".sidebar ul button");

const reset = (element) => {
  btns.forEach((btn) => {
    if (element === btn) return;
    btn.classList.remove("active");
  });

  subMenus.forEach((menu) => {
    menu.style.height = 0;
  });
};

const openSubmenu = (element) => {
  if ($(element).hasClass("active")) {
    element.classList.remove("active");
    const subMenu = $(element).next()[0];
    subMenu.style.height = 0;
  } else {
    reset(element);
    element.classList.add("active");
    const subMenu = $(element).next()[0];
    subMenu.style.height = subMenu.scrollHeight + "px";
  }
};

const gotoPage = (element) => {
  reset(element);
  element.classList.add("active");
};

/////////////////////////////content////######################################
const content = document.getElementById("content");

function loadPage(page) {
  fetch("../pages/" + page)
    .then((e) => e.text())
    .then((data) => {
      content.innerHTML = data;

      if (page === "courseJs.html") {
        CourseJS();
      }
      if (page === "cousesjq.html") {
        CourseJQ();
      }
    })
    .catch(() => {
      content.innerHTML = "<h2>Page not found</h2>";
    });
}
////////////////////////drak mode function/////////////////////////////

const darkBtn = document.getElementById("darkModeBtn");

if (darkBtn) {
  darkBtn.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if ($("body").hasClass("dark-mode")) {
      darkBtn.textContent = "☀️";
    } else {
      darkBtn.textContent = "🌙";
    }
  });
}
