let isFrench = true;
function toggleLanguage(){
if(isFrench){
document.getElementById("hero-title").innerText="Digital Innovation Serving Africa";
document.getElementById("hero-sub").innerText="We support ambitious companies in their digital transformation.";
document.querySelector(".lang-switch").innerText="FR";
isFrench=false;
}else{
document.getElementById("hero-title").innerText="L’Innovation Digitale au Service de l’Afrique";
document.getElementById("hero-sub").innerText="Nous accompagnons les entreprises ambitieuses dans leur transformation digitale.";
document.querySelector(".lang-switch").innerText="EN";
isFrench=true;
}
}
const cards = document.querySelectorAll('.case-card, .testimonial-card');
gsap.registerPlugin(ScrollTrigger);

// Hero intro animation
gsap.utils.toArray(".case-card").forEach(card => {
  gsap.from(card, {
    scrollTrigger:{
      trigger:card,
      start:"top 85%"
    },
    y:80,
    opacity:0,
    duration:1,
    ease:"power3.out"
  });
});

gsap.to(".hero",{
  backgroundPosition:"50% 60%",
  scrollTrigger:{
    trigger:".hero",
    start:"top top",
    scrub:true
  }
});


// 3D tilt effect
document.addEventListener("mousemove", (e) => {
  let x = (window.innerWidth / 2 - e.pageX) / 30;
  let y = (window.innerHeight / 2 - e.pageY) / 30;

  gsap.to(".hero-content", {
    rotationY: x,
    rotationX: -y,
    duration: 1,
    ease: "power2.out"
  });
});
