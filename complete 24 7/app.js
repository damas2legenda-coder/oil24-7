const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const calcBtn = document.getElementById("calcBtn");
const result = document.getElementById("result");
const toTop = document.getElementById("toTop");
const contactForm = document.getElementById("contactForm");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

if (calcBtn) {
  calcBtn.addEventListener("click", () => {
    const fuelType = Number(document.getElementById("fuelType").value);
    const liters = Number(document.getElementById("liters").value);
    const delivery = Number(document.getElementById("delivery").value);

    if (!liters || liters < 1) {
      result.textContent = "Iltimos, to'g'ri litr kiriting.";
      return;
    }

    const total = fuelType * liters + delivery;
    result.textContent = `Jami: ${total.toLocaleString("uz-UZ")} so'm`;
  });
}

window.addEventListener("scroll", () => {
  if (window.scrollY > 240) {
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
});

if (toTop) {
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!name || !phone) {
      alert("Iltimos, ism va telefon raqamni kiriting.");
      return;
    }

    alert("Buyurtmangiz qabul qilindi. Tez orada siz bilan bog'lanamiz.");
    contactForm.reset();
  });
}
