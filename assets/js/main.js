/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll(".nav__link");
const LinkAction = () => {
  const navMenu = document.getElementById("nav-menu");
  navMenu.classList.remove("show-menu");
};
navLink.forEach((n) => n.addEventListener("click", LinkAction));

/*=============== GSAP ANIMATION ===============*/
gsap.from("home__img-11", 1, { opacity: 0, y: 200, delay: 0.1 });
gsap.from("home__img-14", 1, { opacity: 0, y: 200, delay: 0.5 });
gsap.from("home__img-15", 1, { opacity: 0, y: 200, delay: 0.8 });
gsap.from("home__img-16", 1, { opacity: 0, y: 200, delay: 1.1 });
gsap.from("home__img-10", 1, {
  opacity: 0,
  y: 200,
  delay: 1.5,
  ease: "back.out(1.2)",
});
gsap.from("home__img-5", 1, {
  opacity: 0,
  y: 200,
  delay: 2,
  ease: "bounce.out",
});
gsap.from("home__img-8", 1, {
  opacity: 0,
  y: 200,
  delay: 2.5,
  ease: "bounce.out",
});
gsap.from("home__img-3", 1, {
  opacity: 0,
  x: -100,
  rotation: -20,
  delay: 3,
  ease: "back.out(1.2)",
});
gsap.from("home__img-2", 1, {
  opacity: 0,
  x: -100,
  rotation: -20,
  delay: 3.5,
  ease: "back.out(1.2)",
});
gsap.from("home__img-1", 1, {
  opacity: 0,
  x: -100,
  rotation: -20,
  delay: 4,
  ease: "back.out(1.2)",
});
gsap.from("home__img-6", 1, {
  opacity: 0,
  x: -100,
  rotation: 20,
  delay: 3.5,
  ease: "back.out(1.2)",
});
gsap.from("home__img-9", 1, {
  opacity: 0,
  x: -100,
  rotation: 20,
  delay: 4,
  ease: "back.out(1.2)",
});
gsap.from("home__img-7", 1, {
  opacity: 0,
  y: -100,
  rotation: 20,
  delay: 4,
  ease: "bounce.out",
});
gsap.from("home__img-4", 1, {
  opacity: 0,
  y: -100,
  rotation: 20,
  delay: 4.5,
  ease: "bounce.out",
});
gsap.from("home__img-13", 1, {
  opacity: 0,
  y: -100,
  rotation: 20,
  delay: 5,
  ease: "back.out(1.2)",
});
gsap.from("home__img-12", 1, {
  opacity: 0,
  y: -100,
  rotation: 20,
  delay: 5,
  ease: "back.out(1.2)",
});
gsap.from("home__title", 1, {
  opacity: 0,
  y: -100,
  rotation: 20,
  delay: 5,
  ease: "back.out(1.2)",
});
