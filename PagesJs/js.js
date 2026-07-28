function CourseJS() {
  const js1Btn = document.getElementById("js1Btn");

  //js1
  if (js1Btn) {
    js1Btn.addEventListener("click", function () {
      const name = prompt("Enter your name:");
      alert("Hello, " + name);
    });
  }
  //js2
  const js2Btn = document.getElementById("js2Btn");
  if (js2Btn) {
    js2Btn.addEventListener("click", function () {
      const s = prompt("Enter a number:");
      const n = Number(s);
      alert("Number + 1 = " + (n + 1));
    });
  }
  //js3
  const js3Btn = document.getElementById("js3Btn");
  if (js3Btn) {
    js3Btn.addEventListener("click", function () {
      const n = Number(prompt("Enter a number:"));
      if (n > 0) alert("Positive");
      else alert("Negative or zero");
    });
  }
  //js4
  const js4Btn = document.getElementById("js4Btn");
  if (js4Btn) {
    js4Btn.addEventListener("click", function () {
      const meteo = prompt("enter un number? (1/2/3/4)");
      switch (meteo) {
        case "1":
          alert("red");
          break;
        case "2":
          alert("blue");
          break;
        case "3":
          alert("yellow");
          break;
        case "4":
          alert("gray");
          break;
        default:
          alert("Unknown");
      }
    });
  }
  //js5
  const js5Btn = document.getElementById("js5Btn");
  if (js5Btn) {
    js5Btn.addEventListener("click", function () {
      let i = 1;
      let fin = "";
      while (i <= 7) {
        fin += i + "\n";
        i++;
      }
      const box = document.getElementById("js5fin");
      if (box) box.textContent = fin;
    });
  }

  //   js6

  const js6Btn = document.getElementById("js6Btn");
  if (js6Btn) {
    js6Btn.addEventListener("click", function () {
      let fin = "";
      for (let i = 0; i <= 5; i++) fin += i + "\n";
      const box = document.getElementById("js6fin");
      if (box) box.textContent = fin;
    });
  }
  // js7
  const js7Btn = document.getElementById("js7Btn");
  if (js7Btn) {
    js7Btn.addEventListener("click", function () {
      const films = ["luffi", "zoro", "nami"];
      const res = document.getElementById("js7Out");

      res.textContent = "length=" + films.length + ", first=" + films[0];
    });
  }
  // js8
  const js8Btn = document.getElementById("js8Btn");

  js8Btn.addEventListener("click", function () {
    const r1 = document.getElementById("js8P1");
    const r2 = document.getElementById("js8P2");

    const arr = ["HTML", "CSS"];
    arr.push("JS");
    arr.push("jquery");

    r1.textContent = "Before pop: " + arr.slice(",");

    arr.pop();

    r2.textContent = "After pop: " + arr.slice(",");
  });

  //js9
  const js9Btn = document.getElementById("js9Btn");

  js9Btn.addEventListener("click", function () {
    const T = prompt("Enter text:");
    const w = prompt("Search word:");
    const idx = T.indexOf(w);
    const sw = T.startsWith(w);
    const ew = T.endsWith(w);
    const reslt = document.getElementById("js9P");
    if (reslt)
      reslt.textContent =
        "indexOf=" + idx + "\nstartsWith=" + sw + "\nendsWith=" + ew;
  });

  // js10
  const js10Btn = document.getElementById("js10Btn");

  js10Btn.addEventListener("click", function () {
    const num = Math.floor(Math.random() * 10);

    const res = document.getElementById("js10p");
    if (res) res.textContent = "Dice: " + num;
  });

  // ===================== DOM 1..10 =====================
  // dom1
  const dom1Btn = document.getElementById("dom1Btn");

  dom1Btn.addEventListener("click", function () {
    const pList = document.getElementsByTagName("p");
    const res = document.getElementById("dom1Op");
    res.textContent = "p count = " + pList.length;
  });
  // dom2
  const dom2Btn = document.getElementById("dom2Btn");
  if (dom2Btn) {
    dom2Btn.addEventListener("click", function () {
      const elts = document.getElementsByClassName("demoClass");
      const re = document.getElementById("dom2p");
      if (re) re.textContent = "demoClass count = " + elts.length;
    });
  }
  // doom3
  const dom3Btn = document.getElementById("dom3Btn");
  if (dom3Btn) {
    dom3Btn.addEventListener("click", function () {
      const el = document.getElementById("dom3Text");
      el.textContent =
        "Changed by textContent:\nNew name added : ahmad zakaria.";
    });
  }
  // domm4
  const dom4Btn = document.getElementById("dom4Btn");
  if (dom4Btn) {
    dom4Btn.addEventListener("click", function () {
      const n = document.querySelectorAll(".dom4Item").length;
      const res = document.getElementById("dom4Out");
      res.textContent = "Counte = " + n;
    });
  }
  // domm5
  const dom5Btn = document.getElementById("dom5Btn");
  let charCode = 67;
  if (dom5Btn) {
    dom5Btn.addEventListener("click", function () {
      const ul = document.getElementById("dom5List");

      ul.innerHTML += `<li>${String.fromCharCode(charCode)}</li>`;
      charCode++;
    });
  }
  // dom6
  const dom6Btn = document.getElementById("dom6Btn");

  if (dom6Btn) {
    dom6Btn.addEventListener("click", function () {
      const box = document.getElementById("dom6Box");
      if (!box) return;

      box.classList.toggle("domActive");
    });
  }

  // domm7
  count = 0;
  const dom7Btn = document.getElementById("dom7Btn");
  if (dom7Btn) {
    dom7Btn.addEventListener("click", function () {
      const ul = document.getElementById("dom7List");

      const li = document.createElement("li");
      li.id = "lang" + count;
      count = count + 1;
      li.textContent = prompt("enter un langauge");
      ul.appendChild(li);
    });
  }
  // dom8
  const dom8Btn = document.getElementById("dom8Btn");
  if (dom8Btn) {
    dom8Btn.addEventListener("click", function () {
      const listUL = document.getElementById("dom8List");
      const secondLI = document.getElementById("dom8Second");
      if (!listUL || !secondLI) return;

      const newli = document.createElement("li");
      newli.textContent = "First";
      listUL.insertBefore(newli, secondLI);
    });
  }
  // doom9
  const dom9Btn = document.getElementById("dom9Btn");
  if (dom9Btn) {
    dom9Btn.addEventListener("click", function () {
      const listUl = document.getElementById("dom9List");
      const oldLi = document.getElementById("dom9Old");

      const newLI = document.createElement("li");
      newLI.textContent = "New";
      listUl.replaceChild(newLI, oldLi);
    });
  }
  // domm10
  const dom10Btn = document.getElementById("dom10Btn");

  dom10Btn.addEventListener("click", function () {
    const listul = document.getElementById("dom10List");
    const del = document.getElementById("dom10Kill");

    listul.removeChild(del);
  });

  // regex
  // rg1
  const regex1Btn = document.getElementById("regex1Btn");
  if (regex1Btn) {
    regex1Btn.addEventListener("click", function () {
      const regex = /@/;
      const inp = document.getElementById("regex1Inp");
      const res = document.getElementById("rgx1");
      res.textContent = "Result: " + regex.test(inp.value);
    });
  }
  // rg2
  const regex2Btn = document.getElementById("regex2Btn");
  if (regex2Btn) {
    regex2Btn.addEventListener("click", function () {
      const r = /abc/;
      const inp = document.getElementById("regex2Inp");
      const re = document.getElementById("rgx2");
      re.textContent = "Result:: " + r.test(inp.value);
    });
  }
  // rg3
  const regex3Btn = document.getElementById("regex3Btn");
  regex3Btn.addEventListener("click", function () {
    const r = /[abc]/;
    const inp = document.getElementById("regex3Inp");
    const rest = document.getElementById("rgx3");
    rest.textContent = "Result: " + r.test(inp.value);
  });
  // rg4
  const regex4Btn = document.getElementById("regex4Btn");
  if (regex4Btn) {
    regex4Btn.addEventListener("click", function () {
      const r = /[a-z]/;
      const inp = document.getElementById("regex4Inp");
      const rest = document.getElementById("rgx4");
      rest.textContent = "Result: " + r.test(inp.value);
    });
  }
  // rg5
  const regex5Btn = document.getElementById("regex5Btn");
  if (regex5Btn) {
    regex5Btn.addEventListener("click", function () {
      const r = /\d/;
      const inp = document.getElementById("regex5Inp");
      const res = document.getElementById("rgx5");
      res.textContent = "Result: " + r.test(inp.value);
    });
  }
  // rg6
  const regex6Btn = document.getElementById("regex6Btn");
  if (regex6Btn) {
    regex6Btn.addEventListener("click", function () {
      const r = /a.c/;
      const inp = document.getElementById("regex6Inp");
      const res = document.getElementById("rgx6");
      res.textContent = "Result: " + r.test(inp.value);
    });
  }
  // rg7
  const regex7Btn = document.getElementById("regex7Btn");
  if (regex7Btn) {
    regex7Btn.addEventListener("click", function () {
      const r = /a\-c/;
      const inp = document.getElementById("regex7Inp");
      const res = document.getElementById("rgx7");
      res.textContent = "Result: " + r.test(inp.value);
    });
  }
  // rg8
  const regex8Btn = document.getElementById("regex8Btn");
  if (regex8Btn) {
    regex8Btn.addEventListener("click", function () {
      const r = /a.+c/;
      const inp = document.getElementById("regex8Inp");
      const red = document.getElementById("rgx8");
      red.textContent = "Result: " + r.test(inp.value);
    });
  }
  // rg9
  const regex9Btn = document.getElementById("regex9Btn");
  if (regex9Btn) {
    regex9Btn.addEventListener("click", function () {
      const r = /a.*c/;
      const inp = document.getElementById("regex9Inp");
      const rest = document.getElementById("rgx9");
      rest.textContent = "Result: " + r.test(inp.value);
    });
  }
  // rg10
  const regex10Btn = document.getElementById("regex10Btn");
  if (regex10Btn) {
    regex10Btn.addEventListener("click", function () {
      const r = /.+@.+\..+/;
      const inp = document.getElementById("regex10Inp");
      const rest = document.getElementById("rgx10");
      rest.textContent = "Result: " + r.test(inp.value);
    });
  }

  //// /////////////////////////css js /////////////////////////

  // const jsCards = document.querySelectorAll(".jsCard");

  // jsCards.forEach((card) => {
  //   card.style.backgroundColor = "rgb(211, 237, 237)";
  //   card.style.padding = "10px";
  //   card.style.margin = "5px";
  //   card.style.borderRadius = "13px";
  //   card.style.transition = "1s";

  //   card.addEventListener("mouseenter", () => {
  //     card.style.backgroundColor = "rgb(179, 219, 219)";
  //     card.style.boxShadow = "10px 2px 0px gray";
  //     card.style.borderLeft = "6px solid rgb(0, 0, 0)";
  //   });

  //   card.addEventListener("mouseleave", () => {
  //     card.style.backgroundColor = "rgb(211, 237, 237)";
  //     card.style.boxShadow = "none";
  //     card.style.borderLeft = "none";
  //   });
  // });

  // const courseJs = document.querySelector(".courseJs");
  // courseJs.style.width = "90%";
  // courseJs.style.margin = "auto";

  // const courseType = document.querySelector(".coursestype");
  // courseType.style.fontSize = "28px";
  // courseType.style.color = "rgb(0, 0, 0)";
  // courseType.style.textAlign = "center";
  // courseType.style.borderBottom = "2px solid rgb(0, 0, 0)";
  // const but = document.querySelectorAll(".jsBtn");

  // but.forEach((butt) => {
  //   butt.style.width = "60px";
  //   butt.style.backgroundColor = "transparent";
  //   butt.style.color = "rgb(255, 0, 0)";
  //   butt.style.borderRadius = "15px";
  //   butt.style.fontSize = "20px";
  // });
  const dark = $("body").hasClass("dark-mode");

  const jsCards = document.querySelectorAll(".jsCard");

  jsCards.forEach((card) => {
    card.style.padding = "10px";
    card.style.margin = "5px";
    card.style.borderRadius = "13px";
    card.style.transition = "1s";

    if (dark) {
      card.style.backgroundColor = "#222";
      card.style.color = "#f1f1f1";
    } else {
      card.style.backgroundColor = "rgb(255, 255, 255)";
      card.style.color = "#000";
    }
    // hover
    card.addEventListener("mouseenter", () => {
      if (dark) {
        card.style.backgroundColor = "#2c2c2c";
        card.style.boxShadow = "0 0 10px #000";
        card.style.borderLeft = "6px solid #f1f1f1";
      } else {
        card.style.backgroundColor = "rgb(179, 219, 219)";
        card.style.boxShadow = "10px 2px 0px gray";
        card.style.borderLeft = "6px solid rgb(0, 0, 0)";
      }
    });

    card.addEventListener("mouseleave", () => {
      if (dark) {
        card.style.backgroundColor = "#222";
        card.style.boxShadow = "none";
        card.style.borderLeft = "none";
      } else {
        card.style.backgroundColor = "rgb(255, 255, 255)";
        card.style.boxShadow = "none";
        card.style.borderLeft = "none";
      }
    });
  });
  ///////////////////////////////////////////////////////

  const courseJs = document.querySelector(".courseJs");

  courseJs.style.width = "90%";
  courseJs.style.margin = "auto";

  const courseType = document.querySelector(".coursestype");

  courseType.style.fontSize = "28px";
  courseType.style.textAlign = "center";

  if (dark) {
    courseType.style.color = "#f1f1f1";
    courseType.style.borderBottom = "2px solid #f1f1f1";
  } else {
    courseType.style.color = "#000";
    courseType.style.borderBottom = "2px solid #000";
  }

  const but = document.querySelectorAll(".jsBtn");

  but.forEach((btn) => {
    btn.style.width = "60px";
    btn.style.backgroundColor = "transparent";
    btn.style.borderRadius = "15px";
    btn.style.fontSize = "20px";

    if (dark) {
      btn.style.color = "#ff7675";
    } else {
      btn.style.color = "rgb(255, 0, 0)";
    }
  });
}
// CourseJS();

/////////////////////////////////////css dom
