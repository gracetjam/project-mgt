const scriptURL =
  "https://script.google.com/macros/s/AKfycbwMycpBzGZOXR9M8nb8TJ6ykcP-0TtasERcfvonGNchWjxsZy3iXf_5kKqm-xLQSab6SA/exec";

const form = document.forms["submit-to-google-sheet"];
const msg = document.getElementById("msg");
let msgTimeout;

function showNotification(text, status = "success") {
  const alertClass = status === "success" ? "alert-success" : "alert-danger";
  msg.className = `alert mt-3 ${alertClass}`;
  msg.textContent = text;
  msg.classList.remove("d-none");

  if (msgTimeout) {
    clearTimeout(msgTimeout);
  }
  msgTimeout = setTimeout(() => {
    msg.classList.add("d-none");
    msg.textContent = "";
  }, 5000);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  generateDateReg();

  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then((response) => {
      console.log("Data submitted successfully!", response);
      showNotification("Thank you for subscribing! We will be in touch soon.");
      form.reset();
    })
    .catch((error) => {
      console.error("Submission failed:", error.message);
      showNotification("Submission failed. Please try again!", "error");
    });
});

function generateDateReg() {
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-GB"); // dd/mm/yyyy
  const formattedTime = today.toLocaleTimeString("en-GB"); // hh:mm:ss

  document.getElementById("Reg").value = formattedDate;
  document.getElementById("RegTime").value = formattedTime;

  console.log(`Date loaded: ${formattedDate} ${formattedTime}`);
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: "smooth",
      });
    }
  });
});

window.addEventListener("scroll", () => {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 80) {
    nav.classList.add("shadow", "bg-dark");
  } else {
    nav.classList.remove("shadow", "bg-dark");
  }
});

console.log("script.js loaded successfully!");
