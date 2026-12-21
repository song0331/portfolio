const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  nav.classList.toggle("fixed", window.scrollY >= 220);
});


// const nav = document.querySelector("nav");
// const navLinks = document.querySelectorAll("nav a");
// const sections = document.querySelectorAll("main section");

// window.addEventListener("scroll", () => {
//   nav.classList.toggle("fixed", window.scrollY >= 220);
// });

// navLinks.forEach(link => {
//   link.addEventListener("click", (e) => {
//     e.preventDefault();

//     const targetId = link.getAttribute("href");
//     const target = document.querySelector(targetId);

//     if (!target) return;

//     const offset = 60;

//     const targetPosition =
//       target.getBoundingClientRect().top +
//       window.scrollY -
//       offset;

//     window.scrollTo({
//       top: targetPosition,
//       behavior: "smooth"
//     });
//   });
// });