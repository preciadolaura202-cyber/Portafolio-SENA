(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Menú para celular
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav__links");
  toggle?.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.textContent = open ? "×" : "☰";
  });
  links?.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
    if (toggle) toggle.textContent = "☰";
  }));

  // Aparición suave al entrar en pantalla
  const reveal = document.querySelectorAll(".reveal");
  reveal.forEach((el, index) => {
    const parent = el.parentElement;
    const siblings = parent ? [...parent.children].filter(child => child.classList.contains("reveal")) : [];
    const siblingIndex = Math.max(0, siblings.indexOf(el));
    const delay = Math.min(siblingIndex * 90, 360);
    el.style.setProperty("--delay", delay + "ms");
  });

  if (!reduced && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: "0px 0px -45px 0px" });
    reveal.forEach(el => observer.observe(el));
  } else {
    reveal.forEach(el => el.classList.add("visible"));
  }

  // Carrusel de proyectos: una tarjeta protagonista a la vez.
  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const track = carousel.querySelector(".projects-track");
    const cards = [...carousel.querySelectorAll(".project-card")];
    const dots = [...carousel.querySelectorAll(".dot")];
    const prev = carousel.querySelector(".carousel-btn--prev");
    const next = carousel.querySelector(".carousel-btn--next");
    let current = 0;
    let timer;
    let startX = 0;

    const goTo = (index, userAction = false) => {
      current = (index + cards.length) % cards.length;
      track.style.transform = `translateX(-${current * 100}%)`;
      cards.forEach((card, i) => card.classList.toggle("is-active", i === current));
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === current);
        dot.setAttribute("aria-current", i === current ? "true" : "false");
      });
      if (userAction) restart();
    };

    const start = () => {
      if (reduced) return;
      timer = window.setInterval(() => goTo(current + 1), 5200);
    };
    const stop = () => window.clearInterval(timer);
    const restart = () => { stop(); start(); };

    prev?.addEventListener("click", () => goTo(current - 1, true));
    next?.addEventListener("click", () => goTo(current + 1, true));
    dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i, true)));
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);
    carousel.addEventListener("touchstart", e => { startX = e.changedTouches[0].clientX; }, {passive:true});
    carousel.addEventListener("touchend", e => {
      const distance = e.changedTouches[0].clientX - startX;
      if (Math.abs(distance) > 45) goTo(current + (distance < 0 ? 1 : -1), true);
    }, {passive:true});
    goTo(0);
    start();
  }

  // Una luz muy discreta siguiendo el mouse
  const glow = document.querySelector(".cursor-glow");
  if (glow && !reduced && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("pointermove", e => {
      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
    });
  }

  // Mariposas: pocas y pequeñas para conservar la personalidad sin recargar la página.
  const canvas = document.getElementById("butterflies");
  if (!canvas || reduced) return;
  const ctx = canvas.getContext("2d");
  let w, h, butterflies = [];
  const colors = ["#c77dff", "#ff4fa3", "#00d4ff"];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    butterflies = Array.from({length: Math.min(9, Math.max(4, Math.floor(w / 180)))}, make);
  }
  function make() {
    return {x:Math.random()*w,y:Math.random()*h,s:5+Math.random()*4,a:Math.random()*Math.PI*2,v:.15+Math.random()*.25,c:colors[Math.floor(Math.random()*colors.length)],f:Math.random()*6.28};
  }
  function draw(b) {
    const flap = Math.abs(Math.sin(b.f));
    ctx.save(); ctx.translate(b.x,b.y); ctx.rotate(b.a); ctx.globalAlpha=.25; ctx.fillStyle=b.c;
    ctx.beginPath(); ctx.ellipse(-b.s*.55,0,b.s*.65,b.s*(.45+flap*.25),-.35,0,Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(b.s*.55,0,b.s*.65,b.s*(.45+flap*.25),.35,0,Math.PI*2); ctx.fill();
    ctx.globalAlpha=.6; ctx.fillStyle="#fff"; ctx.fillRect(-.7,-b.s*.45,1.4,b.s*.9);
    ctx.restore();
  }
  function loop() {
    ctx.clearRect(0,0,w,h);
    butterflies.forEach(b => {
      b.f += .045; b.x += Math.cos(b.a)*b.v; b.y += Math.sin(b.a)*b.v-.04;
      if(b.x < -20) b.x=w+20; if(b.x>w+20)b.x=-20; if(b.y<-20)b.y=h+20; if(b.y>h+20)b.y=-20;
      draw(b);
    });
    requestAnimationFrame(loop);
  }
  resize(); window.addEventListener("resize",resize); loop();
})();