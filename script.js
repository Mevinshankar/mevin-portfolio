// Typing Animation
const roles = ["B.Tech Information Technology Student","Full Stack Developer","Java Programmer","Python Developer","AI Enthusiast"];
let roleIndex = 0, charIndex = 0, deleting = false;
const typing = document.getElementById("typing");

function typeEffect() {
  const currentRole = roles[roleIndex];
  if (!deleting) {
    typing.textContent = currentRole.substring(0, charIndex);
    charIndex++;
    if (charIndex > currentRole.length) { deleting = true; setTimeout(typeEffect, 1200); return; }
  } else {
    typing.textContent = currentRole.substring(0, charIndex);
    charIndex--;
    if (charIndex < 0) { deleting = false; roleIndex++; if (roleIndex >= roles.length) roleIndex = 0; }
  }
  setTimeout(typeEffect, deleting ? 50 : 100);
}
typeEffect();

// Floating Particles
const particles = document.getElementById("particles");
for (let i = 0; i < 40; i++) {
  const p = document.createElement("span");
  p.classList.add("particle");
  p.style.left = Math.random() * 100 + "%";
  p.style.animationDuration = (10 + Math.random() * 15) + "s";
  p.style.animationDelay = Math.random() * 5 + "s";
  p.style.width = (3 + Math.random() * 5) + "px";
  p.style.height = p.style.width;
  p.style.background = Math.random() > 0.5 ? "#ff5e00" : "#00b2ff";
  particles.appendChild(p);
}

// Navbar Active Link
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");
window.addEventListener("scroll", () => {
  sections.forEach(sec => {
    const top = window.scrollY;
    const offset = sec.offsetTop - 150;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");
    if (top >= offset && top < offset + height) {
      navLinks.forEach(link => link.classList.remove("active"));
      const active = document.querySelector("nav ul li a[href*=" + id + "]");
      if (active) active.classList.add("active");
    }
  });
});

// Navbar Background
window.addEventListener("scroll", () => {
  const nav = document.querySelector("nav");
  if (window.scrollY > 50) {
    nav.style.background = "rgba(0,0,0,.9)";
    nav.style.boxShadow = "0 0 20px rgba(0,178,255,.3)";
  } else {
    nav.style.background = "rgba(10,10,10,.7)";
    nav.style.boxShadow = "none";
  }
});

// Reveal Animation
const reveal = document.querySelectorAll("section");
function revealSection() {
  const trigger = window.innerHeight * 0.85;
  reveal.forEach(sec => { if (sec.getBoundingClientRect().top < trigger) sec.classList.add("show"); });
}
window.addEventListener("scroll", revealSection);
revealSection();

// Contact Form (guarded - no <form> element in current markup)
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent successfully.");
    form.reset();
  });
}

// Scroll To Top Button
const topBtn = document.createElement("button");
topBtn.innerHTML = "<i class='fas fa-arrow-up'></i>";
topBtn.id = "topBtn";
document.body.appendChild(topBtn);
Object.assign(topBtn.style, {
  position: "fixed", right: "25px", bottom: "25px", width: "55px", height: "55px",
  borderRadius: "50%", border: "none", cursor: "pointer", background: "#ff5e00",
  color: "white", fontSize: "20px", display: "none", boxShadow: "0 0 20px #ff5e00"
});
window.addEventListener("scroll", () => { topBtn.style.display = window.scrollY > 500 ? "block" : "none"; });
topBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Console Message
console.log("%cWelcome Recruiter 👋", "color:#00b2ff;font-size:22px;font-weight:bold");
console.log("%cPortfolio Developed by Mevinshankar K S", "color:#ff5e00;font-size:16px;");
