const state = {
  active: "home",
  introDone: false,
  pointer: { x: window.innerWidth / 2, y: window.innerHeight / 2 }
};

const screens = {
  home: document.querySelector("#home"),
  batman: document.querySelector("#batman"),
  superman: document.querySelector("#superman"),
  flash: document.querySelector("#flash"),
  compare: document.querySelector("#compare")
};

// Programmatic synthesizer for a high-end cinematic Whoosh sound
function playWhooshSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    // Sub-frequency triangle sweep
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(40, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(190, ctx.currentTime + 0.65);
    osc.frequency.exponentialRampToValueAtTime(25, ctx.currentTime + 1.3);
    
    // Dynamic filter sweep for whoosh wind effect
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(80, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1100, ctx.currentTime + 0.65);
    filter.frequency.exponentialRampToValueAtTime(60, ctx.currentTime + 1.3);
    
    // Volume envelope
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.42, ctx.currentTime + 0.65);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.3);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 1.3);
  } catch (e) {
    // Fail silently if browser blocks context autoplay
    console.warn("AudioContext blocked/prevented: ", e);
  }
}

// Bind audio whoosh to global namespace for page-transition hook
window.DC = window.DC || {};
window.DC.onWhoosh = playWhooshSound;

function finishIntro() {
  if (state.introDone) return;
  state.introDone = true;
  
  const introEl = document.querySelector("#intro");
  if (introEl) {
    introEl.classList.add("is-done");
  }
  document.body.classList.add("ready");
  
  const batmanCard = document.querySelector(".hero-card--batman");
  const supermanCard = document.querySelector(".hero-card--superman");
  const flashCard = document.querySelector(".hero-card--flash");
  const nav = document.querySelector(".nav");
  const titleWrap = document.querySelector(".home__title-wrap");
  
  // Progressive reveal timeline (Timeline starts at 8.0s after dissolve)
  if (typeof gsap !== 'undefined') {
    const revealTimeline = gsap.timeline({
      onComplete: () => {
        // Enable card hovers & selections at 9.2s
        if (batmanCard) {
          batmanCard.style.pointerEvents = "all";
          batmanCard.style.opacity = 1;
        }
        if (supermanCard) {
          supermanCard.style.pointerEvents = "all";
          supermanCard.style.opacity = 1;
        }
        if (flashCard) {
          flashCard.style.pointerEvents = "all";
          flashCard.style.opacity = 1;
        }
        if (nav) {
          nav.style.pointerEvents = "all";
          nav.style.opacity = 1;
        }
        if (titleWrap) {
          titleWrap.style.pointerEvents = "all";
          titleWrap.style.opacity = 1;
        }
      }
    });
    
    // 8.3s: Batman & Superman cards enter simultaneously with Y-axis spring rotation
    revealTimeline.fromTo(batmanCard, 
      { opacity: 0, x: -320, rotateY: -25 },
      { opacity: 1, x: 0, rotateY: 0, duration: 1.4, ease: "back.out(1.3)" },
      0.3
    );
    
    revealTimeline.fromTo(supermanCard,
      { opacity: 0, x: 320, rotateY: 25 },
      { opacity: 1, x: 0, rotateY: 0, duration: 1.4, ease: "back.out(1.3)" },
      0.3
    );
    
    revealTimeline.fromTo(flashCard,
      { opacity: 0, y: 320, rotateX: 25 },
      { opacity: 1, y: 0, rotateX: 0, duration: 1.4, ease: "back.out(1.3)" },
      0.5
    );
    
    // Trigger card metallic sweep classes at 8.6s
    revealTimeline.add(() => {
      if (batmanCard) batmanCard.classList.add("swipe-reflection");
      if (supermanCard) supermanCard.classList.add("swipe-reflection");
      if (flashCard) flashCard.classList.add("swipe-reflection");
    }, 0.6);
    
    // 8.8s: Navigation bar fades in and slides down
    revealTimeline.fromTo(nav,
      { opacity: 0, y: -34 },
      { opacity: 1, y: 0, duration: 0.85, ease: "power2.out" },
      0.8
    );
    
    // 9.0s: "Choose Your Hero" title wrap fades in and slides up
    revealTimeline.fromTo(titleWrap,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.85, ease: "power2.out" },
      1.0
    );
  }
}

function setActive(screenName) {
  Object.values(screens).forEach((screen) => {
    if (screen) screen.classList.remove("is-active");
  });
  if (screens[screenName]) {
    screens[screenName].classList.add("is-active");
  }
  state.active = screenName;
  document.body.classList.toggle("batman-mode", screenName === "batman");
  document.body.classList.toggle("superman-mode", screenName === "superman");
  document.body.classList.toggle("flash-mode", screenName === "flash");
  
  if (window.DC && window.DC.SceneManager) {
    window.DC.SceneManager.switchState(screenName);
  }
  
  // Reveal content with smooth GPU stagger
  if (typeof gsap !== 'undefined' && screens[screenName]) {
    const parts = screens[screenName].querySelectorAll(".kicker, h2, .page-hero p, .micro-lines span, .story-card");
    gsap.fromTo(parts,
      { opacity: 0, y: 32 },
      { opacity: 1, y: 0, duration: 0.82, stagger: 0.08, ease: "power3.out" }
    );
  }
  
  window.scrollTo({ top: 0, behavior: "instant" });
}

function goHero(hero) {
  if (window.DC && window.DC.PageTransition && window.DC.PageTransition.isTransitioning()) return;
  
  finishIntro();
  if (hero === "compare") {
    setActive("compare");
    return;
  }
  
  if (window.DC && window.DC.PageTransition) {
    if (hero === "batman") {
      window.DC.PageTransition.transitionToBatman(() => setActive(hero));
    } else if (hero === "superman") {
      window.DC.PageTransition.transitionToSuperman(() => setActive(hero));
    } else if (hero === "flash") {
      const flashCard = document.querySelector('.hero-card--flash');
      if (flashCard) flashCard.classList.add("is-charging");
      setTimeout(() => {
        window.DC.PageTransition.transitionToFlash(() => setActive(hero));
      }, 600);
    }
  } else {
    setActive(hero);
  }
}

function setupCards() {
  document.querySelectorAll(".hero-card").forEach((card) => {
    const select = () => goHero(card.dataset.select);
    card.addEventListener("click", select);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") select();
    });
  });
}

function setupNav() {
  document.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => goHero(button.dataset.go));
  });
  document.querySelectorAll("[data-home]").forEach((button) => {
    button.addEventListener("click", () => {
      finishIntro();
      setActive("home");
    });
  });
}

function setupKeys() {
  let typed = "";
  window.addEventListener("keydown", (event) => {
    typed = (typed + event.key.toLowerCase()).slice(-48);
    if (typed.includes("batman")) goHero("batman");
    if (typed.includes("krypton")) goHero("superman");
    if (typed.includes("speed")) goHero("flash");
  });
}

function init() {
  if (window.DC) {
    if (window.DC.SceneManager) window.DC.SceneManager.init();
    if (window.DC.ParticleSystem) window.DC.ParticleSystem.init();
    if (window.DC.Lighting) window.DC.Lighting.init();
    
    if (window.DC.HeroAnimations) {
      window.DC.HeroAnimations.setupInteractiveCards();
      window.DC.HeroAnimations.setupAccordion();
      window.DC.HeroAnimations.setupParallax();
    }
  }
  
  setupCards();
  setupNav();
  setupKeys();
  
  // Play space cinematic sequence
  if (window.DC && window.DC.PageTransition) {
    window.DC.PageTransition.playIntro(() => {
      finishIntro();
      setActive("home");
    });
  } else {
    setTimeout(() => {
      finishIntro();
      setActive("home");
    }, 1200);
  }
}

window.addEventListener("DOMContentLoaded", init);
