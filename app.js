(() => {
  "use strict";
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(opened));
      menuButton.textContent = opened ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "☰";
      }
    });
  }

  const calculate = document.getElementById("calculate");
  if (calculate) {
    calculate.addEventListener("click", () => {
      const voltageEl = document.getElementById("voltage");
      const currentEl = document.getElementById("current");
      const pfEl = document.getElementById("pf");
      const result = document.getElementById("result");
      const error = document.getElementById("calc-error");
      const v = Number(voltageEl.value);
      const i = Number(currentEl.value);
      const pf = Number(pfEl.value);
      const valid = voltageEl.value.trim() !== "" && currentEl.value.trim() !== "" &&
        pfEl.value.trim() !== "" && Number.isFinite(v) && Number.isFinite(i) &&
        Number.isFinite(pf) && v > 0 && i >= 0 && pf >= 0 && pf <= 1;
      if (!valid) {
        error.hidden = false;
        error.textContent = "لطفاً ولتاژ مثبت، جریان غیرمنفی و ضریب توان بین صفر و یک وارد کنید.";
        result.textContent = "—";
        return;
      }
      error.hidden = true;
      const kw = Math.sqrt(3) * v * i * pf / 1000;
      result.textContent = `${kw.toFixed(2)} kW`;
    });
  }
  const year = document.getElementById("year");
  if (year) year.textContent = new Intl.NumberFormat("fa-IR").format(new Date().getFullYear());
})();
