window.DC = window.DC || {};

(function() {
  // Register ScrollTrigger with GSAP
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Initialize Lenis Smooth Scroll
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth exponential easeOut
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      smoothTouch: false,
      infinite: false,
    });

    // Synchronize Lenis with ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Tell GSAP ticker to drive Lenis updates
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    // Disable GSAP lag smoothing to prevent visual jumps during high load
    gsap.ticker.lagSmoothing(0);
  }

  // Centralized Tick Listeners
  const tickListeners = [];

  function addTickListener(fn) {
    if (typeof fn === 'function' && !tickListeners.includes(fn)) {
      tickListeners.push(fn);
    }
  }

  function removeTickListener(fn) {
    const index = tickListeners.indexOf(fn);
    if (index > -1) {
      tickListeners.splice(index, 1);
    }
  }

  // Drive all ticks off GSAP ticker for 60fps coordination
  if (typeof gsap !== 'undefined') {
    gsap.ticker.add((time, deltaTime, frame) => {
      for (let i = 0; i < tickListeners.length; i++) {
        tickListeners[i](time, deltaTime, frame);
      }
    });
  }

  // API Exposed
  window.DC.AnimationEngine = {
    lenis,
    stopScroll: () => lenis && lenis.stop(),
    startScroll: () => lenis && lenis.start(),
    scrollTo: (target, options) => lenis && lenis.scrollTo(target, options),
    addTickListener,
    removeTickListener,
    // Modern cinematic bezier curves
    easings: {
      cinematic: "cubic-bezier(0.16, 1, 0.3, 1)",
      expoOut: "cubic-bezier(0.19, 1, 0.22, 1)",
      power3Out: "power3.out",
      power4Out: "power4.out",
      slowMo: "power1.inOut"
    }
  };
})();
