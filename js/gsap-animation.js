gsap.registerPlugin(ScrollTrigger);

/* HERO 3D PARALLAX */
gsap.from(".hero h1", {
  y: 100,
  opacity: 0,
  duration: 1.5,
  ease: "power4.out"
});

gsap.from(".hero p", {
  y: 80,
  opacity: 0,
  delay: 0.3,
  duration: 1.2
});

/* CARDS 3D */
gsap.utils.toArray(".card-3d").forEach(card => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 85%"
    },
    y: 80,
    rotationX: 15,
    opacity: 0,
    duration: 1.2,
    transformPerspective: 1000,
    ease: "power3.out"
  });
});
