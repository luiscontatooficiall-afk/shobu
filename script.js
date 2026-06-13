const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const navLinks = document.querySelectorAll(".main-nav a");
const revealElements = document.querySelectorAll(".reveal");
const ordersInput = document.querySelector("#orders");
const ticketInput = document.querySelector("#ticket");
const ordersOutput = document.querySelector("#orders-output");
const ticketOutput = document.querySelector("#ticket-output");
const recoveredValue = document.querySelector("#recovered-value");

const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("pt-BR");

function updateHeader() {
  header.classList.toggle("scrolled", window.scrollY > 12);
}

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  mainNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  mainNav.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

navLinks.forEach((link) => link.addEventListener("click", closeMenu));

function setRangeProgress(input) {
  const min = Number(input.min);
  const max = Number(input.max);
  const value = Number(input.value);
  const progress = ((value - min) / (max - min)) * 100;
  input.style.setProperty("--progress", `${progress}%`);
}

function updateCalculator() {
  const orders = Number(ordersInput.value);
  const ticket = Number(ticketInput.value);
  const abandonedRevenue = orders * ticket * 0.68;
  const recoveredRevenue = abandonedRevenue * 0.19;

  ordersOutput.textContent = number.format(orders);
  ticketOutput.textContent = currency.format(ticket);
  recoveredValue.textContent = currency.format(recoveredRevenue);

  setRangeProgress(ordersInput);
  setRangeProgress(ticketInput);
}

[ordersInput, ticketInput].forEach((input) => {
  input.addEventListener("input", updateCalculator);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 },
);

revealElements.forEach((element) => revealObserver.observe(element));

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const element = entry.target;
      const target = Number(element.dataset.counter);
      const prefix = element.dataset.prefix || "";
      const suffix = element.dataset.suffix || "";
      const duration = 1100;
      const start = performance.now();

      function animate(now) {
        const elapsed = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - elapsed, 3);
        const current = Math.round(target * eased);
        element.textContent = `${prefix}${number.format(current)}${suffix}`;

        if (elapsed < 1) {
          requestAnimationFrame(animate);
        }
      }

      requestAnimationFrame(animate);
      counterObserver.unobserve(element);
    });
  },
  { threshold: 0.5 },
);

document
  .querySelectorAll("[data-counter]")
  .forEach((counter) => counterObserver.observe(counter));

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 860) closeMenu();
});

updateHeader();
updateCalculator();
