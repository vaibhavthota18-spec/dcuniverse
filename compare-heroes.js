/**
 * DC Universe Premium - Compare Heroes Module
 * Handles all interactive elements for the Compare Heroes section, including
 * WebGL/Canvas background, 3D tilts, GSAP animations, Canvas radar charts,
 * intersection observers, and Web Audio API interactions.
 */

(function () {
  'use strict';

  // Ensure global namespace exists
  window.DC = window.DC || {};

  // --- Data Definitions ---
  const HEROES = {
    batman: {
      name: 'Batman', title: 'The Dark Knight', color: '#f5c95a', colorDark: '#1a2744', colorRgb: '245,201,90',
      stats: { strength: 82, intelligence: 99, combat: 98, durability: 78, speed: 75, leadership: 94, tactical: 100, technology: 98, power: 72 },
      weakness: 'No superpowers — relies entirely on human limits, willpower, and preparation.',
      greatestFeat: 'Defeated Darkseid with a single bullet — the Radion Bullet in Final Crisis.',
      villains: ['Joker', 'Bane', 'Ra\'s al Ghul', 'Riddler', 'Scarecrow', 'Deathstroke'],
      teams: ['Justice League', 'Batman Family', 'The Outsiders', 'Justice League Dark'],
      weapons: ['Batarangs', 'Grapnel Gun', 'Batsuit', 'Batmobile', 'Utility Belt']
    },
    superman: {
      name: 'Superman', title: 'The Man of Steel', color: '#4296f5', colorDark: '#1a3a6e', colorRgb: '66,150,245',
      stats: { strength: 100, intelligence: 88, combat: 85, durability: 100, speed: 95, leadership: 96, tactical: 78, technology: 65, power: 100 },
      weakness: 'Kryptonite radiation, Red Sun energy, Magic-based attacks.',
      greatestFeat: 'Lifted a book of infinite pages — the Book of Infinite Pages weighing eternity.',
      villains: ['Lex Luthor', 'General Zod', 'Brainiac', 'Darkseid', 'Doomsday', 'Parasite'],
      teams: ['Justice League', 'Legion of Super-Heroes', 'Superman Family'],
      weapons: ['Heat Vision', 'Freeze Breath', 'Fortress of Solitude', 'Kryptonian Suit']
    },
    flash: {
      name: 'Flash', title: 'The Fastest Man Alive', color: '#dc143c', colorDark: '#5a0a0a', colorRgb: '220,20,60',
      stats: { strength: 62, intelligence: 72, combat: 74, durability: 65, speed: 100, leadership: 68, tactical: 55, technology: 72, power: 92 },
      weakness: 'Vulnerable when stationary. Cold-based attacks slow molecular vibration.',
      greatestFeat: 'Outran Death itself and the Black Flash through the Speed Force.',
      villains: ['Reverse-Flash', 'Captain Cold', 'Gorilla Grodd', 'Mirror Master', 'Zoom'],
      teams: ['Justice League', 'Flash Family', 'Teen Titans'],
      weapons: ['Speed Force', 'Flash Ring Suit', 'Cosmic Treadmill', 'Lightning Generation']
    }
  };

  const BATTLES = {
    'batman-superman': {
      winner: 'batman', probability: 35,
      reason: 'Batman can win with extensive preparation — Kryptonite, lead-lined suit, and tactical genius. However, in a random encounter, Superman\'s raw power dominates.',
      batmanAdvantages: ['Kryptonite weapons', 'Tactical genius', 'Preparation time', 'Unpredictability'],
      supermanAdvantages: ['Invulnerability', 'Super speed', 'Heat vision', 'Flight', 'Raw power']
    },
    'superman-flash': {
      winner: 'flash', probability: 45,
      reason: 'Flash can phase through Superman\'s attacks and deliver infinite mass punches. Superman\'s durability makes a decisive win difficult for Flash.',
      supermanAdvantages: ['Invulnerability', 'Heat vision', 'Strength', 'Durability'],
      flashAdvantages: ['Speed Force', 'Phasing', 'Time manipulation', 'Infinite mass punch']
    },
    'batman-flash': {
      winner: 'flash', probability: 85,
      reason: 'Flash\'s Speed Force makes him nearly impossible for Batman to counter without extreme preparation. Batman\'s only hope is environment control and traps.',
      batmanAdvantages: ['Preparation', 'Tactical genius', 'Cold-based weapons', 'Environment control'],
      flashAdvantages: ['Speed Force', 'Phasing', 'Lightning', 'Time travel', 'Reaction time']
    }
  };

  // --- Module State ---
  let isCompareActive = false;
  let activeHero = null;
  let activeMatch = null;
  let radarToggles = { batman: true, superman: true, flash: true };
  let mouse = { x: 0, y: 0, normalizedX: 0, normalizedY: 0 };
  let audioContext = null;

  // --- 1. Particle Background System ---
  const ParticleSystem = (function() {
    let canvas, ctx;
    let particles = [];
    let width, height;
    let animationFrameId;
    let targetBgColor = { r: 20, g: 20, b: 25 }; // Default dark neutral
    let currentBgColor = { r: 20, g: 20, b: 25 };
    let particleColor = '255, 255, 255';
    let targetParticleColor = '255, 255, 255';
    
    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.5;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.1;
      }
      
      update() {
        // Move naturally
        this.x += this.vx;
        this.y += this.vy;
        
        // Wrap edges
        if (this.x > width) this.x = 0;
        if (this.x < 0) this.x = width;
        if (this.y > height) this.y = 0;
        if (this.y < 0) this.y = height;
        
        // Mouse interaction
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        let forceDirectionX = dx / distance;
        let forceDirectionY = dy / distance;
        
        const maxDistance = 150;
        let force = (maxDistance - distance) / maxDistance;
        
        if (distance < maxDistance) {
          this.x -= forceDirectionX * force * this.density * 0.2;
          this.y -= forceDirectionY * force * this.density * 0.2;
        }
      }
      
      draw() {
        ctx.fillStyle = `rgba(${particleColor}, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }
    }
    
    function init() {
      canvas = document.getElementById('compare-particles-canvas');
      if (!canvas) return;
      ctx = canvas.getContext('2d');
      
      resize();
      window.addEventListener('resize', resize);
      
      for (let i = 0; i < 150; i++) {
        particles.push(new Particle());
      }
    }
    
    function resize() {
      if (!canvas) return;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }
    
    function setMood(heroId) {
      if (!heroId) {
        targetBgColor = { r: 20, g: 20, b: 25 };
        targetParticleColor = '255, 255, 255';
      } else if (heroId === 'batman') {
        targetBgColor = { r: 10, g: 15, b: 35 }; // Dark blue fog
        targetParticleColor = '245, 201, 90';
      } else if (heroId === 'superman') {
        targetBgColor = { r: 35, g: 25, b: 20 }; // Sunrise warm
        targetParticleColor = '66, 150, 245';
      } else if (heroId === 'flash') {
        targetBgColor = { r: 40, g: 10, b: 10 }; // Dark red
        targetParticleColor = '245, 220, 50'; // Yellow/red mix represented
      }
    }
    
    function lerp(start, end, amt) {
      return (1 - amt) * start + amt * end;
    }
    
    function render() {
      if (!isCompareActive) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }
      
      // Lerp background color
      currentBgColor.r = lerp(currentBgColor.r, targetBgColor.r, 0.05);
      currentBgColor.g = lerp(currentBgColor.g, targetBgColor.g, 0.05);
      currentBgColor.b = lerp(currentBgColor.b, targetBgColor.b, 0.05);
      
      // We're just updating variables for color, string generation below
      particleColor = targetParticleColor; // For simplicity, instant switch on particles
      
      ctx.fillStyle = `rgb(${Math.round(currentBgColor.r)}, ${Math.round(currentBgColor.g)}, ${Math.round(currentBgColor.b)})`;
      ctx.fillRect(0, 0, width, height);
      
      // Draw grid
      drawGrid();
      
      particles.forEach(p => {
        p.update();
        p.draw();
      });
      
      animationFrameId = requestAnimationFrame(render);
    }
    
    function drawGrid() {
      const gridSize = 50;
      ctx.strokeStyle = `rgba(255, 255, 255, 0.02)`;
      ctx.lineWidth = 1;
      
      // Slowly moving grid effect based on time
      let offset = (Date.now() * 0.02) % gridSize;
      
      ctx.beginPath();
      for (let x = offset; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offset; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();
    }
    
    function start() {
      if (!animationFrameId) {
        render();
      }
    }
    
    function stop() {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    }
    
    return { init, setMood, start, stop };
  })();

  // --- 2. 3D Perspective Tilt ---
  const PerspectiveTilt = (function() {
    let board;
    let bounds;
    
    function init() {
      board = document.querySelector('.compare__board');
      if (!board) return;
      
      board.addEventListener('mousemove', onMouseMove);
      board.addEventListener('mouseleave', onMouseLeave);
      board.addEventListener('mouseenter', onMouseEnter);
      
      window.addEventListener('resize', updateBounds);
      updateBounds();
    }
    
    function updateBounds() {
      if (board) bounds = board.getBoundingClientRect();
    }
    
    function onMouseEnter() {
      updateBounds();
    }
    
    function onMouseMove(e) {
      if (!bounds) updateBounds();
      // Calculate mouse position relative to board center
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      
      const mouseX = e.clientX - centerX;
      const mouseY = e.clientY - centerY;
      
      // Calculate rotation (max 2 degrees)
      const rotateX = (mouseY / (bounds.height / 2)) * -2;
      const rotateY = (mouseX / (bounds.width / 2)) * 2;
      
      gsap.to(board, {
        rotationX: rotateX,
        rotationY: rotateY,
        transformPerspective: 1000,
        ease: 'power2.out',
        duration: 0.5
      });
    }
    
    function onMouseLeave() {
      gsap.to(board, {
        rotationX: 0,
        rotationY: 0,
        ease: 'power3.out',
        duration: 1
      });
    }
    
    return { init };
  })();

  // --- 3. Hero Selection ---
  const HeroSelection = (function() {
    function init() {
      const cards = document.querySelectorAll('.hero-select-card[data-hero]');
      cards.forEach(card => {
        card.addEventListener('click', function() {
          const heroId = this.getAttribute('data-hero');
          
          // Toggle active state
          if (this.classList.contains('is-active')) {
            this.classList.remove('is-active');
            activeHero = null;
            ParticleSystem.setMood(null);
            SoundEngine.playTone(null);
          } else {
            cards.forEach(c => c.classList.remove('is-active', 'energy-anim'));
            this.classList.add('is-active');
            
            // Add momentary energy animation
            this.classList.add('energy-anim');
            setTimeout(() => this.classList.remove('energy-anim'), 500);
            
            activeHero = heroId;
            ParticleSystem.setMood(heroId);
            SoundEngine.playTone(heroId);
          }
          
          // Trigger radar update if needed, or highlight bars
          updateHeroUI();
        });
      });
    }
    
    function updateHeroUI() {
      // Highlight energy bars of active hero
      const allBars = document.querySelectorAll('.energy-bar');
      allBars.forEach(bar => {
        bar.style.opacity = '1';
        bar.style.filter = 'grayscale(0%)';
      });
      
      if (activeHero) {
        allBars.forEach(bar => {
          if (bar.getAttribute('data-hero-ref') !== activeHero) {
            bar.style.opacity = '0.4';
            bar.style.filter = 'grayscale(100%)';
          }
        });
      }
    }
    
    return { init };
  })();

  // --- 4. Energy Bars Animation ---
  const EnergyBars = (function() {
    function init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            animateModule(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.2 });
      
      document.querySelectorAll('.stat-module').forEach(module => {
        observer.observe(module);
      });
    }
    
    function animateModule(module) {
      if (module.getAttribute('data-animated') === 'true') return;
      module.setAttribute('data-animated', 'true');
      
      const bars = module.querySelectorAll('.energy-bar');
      bars.forEach((bar, index) => {
        const fill = bar.querySelector('.energy-bar__fill');
        const valText = bar.querySelector('.energy-bar__value');
        if (!fill || !valText) return;
        
        const targetValue = parseInt(fill.getAttribute('data-value'), 10) || 0;
        
        // Animate width
        gsap.to(fill, {
          width: `${targetValue}%`,
          duration: 1.2,
          ease: 'power3.out',
          delay: index * 0.1
        });
        
        // Animate number
        let dummy = { val: 0 };
        gsap.to(dummy, {
          val: targetValue,
          duration: 1.2,
          ease: 'power3.out',
          delay: index * 0.1,
          onUpdate: function() {
            valText.textContent = Math.round(dummy.val);
          }
        });
      });
    }
    
    return { init, animateModule };
  })();

  // --- 5. Animated Radar Chart ---
  const RadarChart = (function() {
    let canvas, ctx;
    let width, height, centerX, centerY, radius;
    const statsList = ['strength', 'speed', 'intelligence', 'combat', 'durability', 'technology', 'leadership'];
    let animatedValues = {
      batman: [0, 0, 0, 0, 0, 0, 0],
      superman: [0, 0, 0, 0, 0, 0, 0],
      flash: [0, 0, 0, 0, 0, 0, 0]
    };
    
    function init() {
      canvas = document.getElementById('radar-canvas');
      if (!canvas) return;
      ctx = canvas.getContext('2d');
      
      resize();
      window.addEventListener('resize', resize);
      
      // Init toggles
      document.querySelectorAll('.radar-toggle[data-hero]').forEach(btn => {
        btn.addEventListener('click', function() {
          const hero = this.getAttribute('data-hero');
          radarToggles[hero] = !radarToggles[hero];
          this.classList.toggle('is-active', radarToggles[hero]);
          updateTargetValues();
        });
      });
      
      // Start render loop specifically for radar
      requestAnimationFrame(renderLoop);
      
      // Initial trigger for values
      setTimeout(updateTargetValues, 500);
    }
    
    function resize() {
      if (!canvas) return;
      const parent = canvas.parentElement;
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = width;
      canvas.height = height;
      centerX = width / 2;
      centerY = height / 2;
      radius = Math.min(width, height) / 2 - 40;
    }
    
    function updateTargetValues() {
      statsList.forEach((stat, i) => {
        Object.keys(HEROES).forEach(hero => {
          let target = radarToggles[hero] ? HEROES[hero].stats[stat] : 0;
          gsap.to(animatedValues[hero], {
            [i]: target,
            duration: 1.2,
            ease: 'back.out(1.2)'
          });
        });
      });
    }
    
    function drawPolygon(values, color, fillAlpha) {
      const sides = statsList.length;
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const angle = (Math.PI * 2 * i / sides) - Math.PI / 2;
        const val = values[i] / 100; // Normalize 0-1
        const x = centerX + Math.cos(angle) * radius * val;
        const y = centerY + Math.sin(angle) * radius * val;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      
      // Fill
      ctx.fillStyle = `rgba(${color}, ${fillAlpha})`;
      ctx.fill();
      
      // Stroke
      ctx.strokeStyle = `rgba(${color}, 0.8)`;
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // Vertices
      for (let i = 0; i < sides; i++) {
        const angle = (Math.PI * 2 * i / sides) - Math.PI / 2;
        const val = values[i] / 100;
        const x = centerX + Math.cos(angle) * radius * val;
        const y = centerY + Math.sin(angle) * radius * val;
        
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${color})`;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
    
    function drawBackground() {
      const sides = statsList.length;
      ctx.clearRect(0, 0, width, height);
      
      // Concentric guides
      const guides = [0.25, 0.5, 0.75, 1.0];
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1;
      
      guides.forEach(g => {
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
          const angle = (Math.PI * 2 * i / sides) - Math.PI / 2;
          const x = centerX + Math.cos(angle) * radius * g;
          const y = centerY + Math.sin(angle) * radius * g;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      });
      
      // Axes and labels
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.font = '12px Orbitron, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      for (let i = 0; i < sides; i++) {
        const angle = (Math.PI * 2 * i / sides) - Math.PI / 2;
        // Axis line
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius);
        ctx.stroke();
        
        // Label
        const labelX = centerX + Math.cos(angle) * (radius + 20);
        const labelY = centerY + Math.sin(angle) * (radius + 20);
        const statName = statsList[i].toUpperCase();
        ctx.fillText(statName, labelX, labelY);
      }
    }
    
    function renderLoop() {
      if (isCompareActive && canvas) {
        drawBackground();
        
        // Draw polygons
        if (radarToggles.batman) drawPolygon(animatedValues.batman, HEROES.batman.colorRgb, 0.15);
        if (radarToggles.superman) drawPolygon(animatedValues.superman, HEROES.superman.colorRgb, 0.15);
        if (radarToggles.flash) drawPolygon(animatedValues.flash, HEROES.flash.colorRgb, 0.15);
      }
      requestAnimationFrame(renderLoop);
    }
    
    return { init };
  })();

  // --- 6. Battle Simulator ---
  const BattleSimulator = (function() {
    let wheelCanvas, ctx;
    let currentProb = 0;
    let targetProb = 0;
    let currentMatchData = null;
    let wheelAnimation;
    
    function init() {
      wheelCanvas = document.getElementById('battle-wheel');
      if (wheelCanvas) {
        ctx = wheelCanvas.getContext('2d');
        resizeWheel();
        window.addEventListener('resize', resizeWheel);
      }
      
      document.querySelectorAll('.battle-match[data-match]').forEach(btn => {
        btn.addEventListener('click', function() {
          const matchId = this.getAttribute('data-match');
          
          document.querySelectorAll('.battle-match').forEach(b => b.classList.remove('is-active'));
          this.classList.add('is-active');
          
          loadMatchup(matchId);
          createRipple(this);
        });
      });
    }
    
    function resizeWheel() {
      if (!wheelCanvas) return;
      const parent = wheelCanvas.parentElement;
      wheelCanvas.width = parent.clientWidth;
      wheelCanvas.height = parent.clientHeight;
      drawWheel(currentProb);
    }
    
    function loadMatchup(matchId) {
      const data = BATTLES[matchId];
      if (!data) return;
      currentMatchData = data;
      
      const heroes = matchId.split('-');
      const h1 = heroes[0];
      const h2 = heroes[1];
      
      // Update UI texts (Assuming elements exist in DOM)
      const container = document.querySelector('.battle-details-container');
      if (container) {
        gsap.to(container, { opacity: 0, duration: 0.3, onComplete: () => {
          // Update contents (dummy selector updates)
          const reasonEl = document.querySelector('.battle-reason');
          if (reasonEl) reasonEl.textContent = data.reason;
          
          const winnerEl = document.querySelector('.battle-winner-name');
          if (winnerEl) winnerEl.textContent = HEROES[data.winner].name + " WINS";
          
          // Animate in
          gsap.to(container, { opacity: 1, duration: 0.5 });
        }});
      }
      
      // Animate Wheel
      targetProb = data.probability;
      
      if (wheelAnimation) wheelAnimation.kill();
      wheelAnimation = gsap.to(this, {
        duration: 1.5,
        ease: 'power3.out',
        onUpdate: function() {
          // manually step currentProb towards targetProb
          currentProb += (targetProb - currentProb) * 0.05;
          drawWheel(currentProb, h1, h2);
          
          // Update countup text
          const pctEl = document.querySelector('.battle-prob-pct');
          if (pctEl) pctEl.textContent = Math.round(currentProb) + '%';
        }
      });
    }
    
    function drawWheel(prob, h1Id = 'batman', h2Id = 'superman') {
      if (!ctx || !wheelCanvas) return;
      const w = wheelCanvas.width;
      const h = wheelCanvas.height;
      const cx = w / 2;
      const cy = h / 2;
      const r = Math.min(w, h) / 2 - 10;
      
      ctx.clearRect(0, 0, w, h);
      
      const c1 = HEROES[h1Id].color;
      const c2 = HEROES[h2Id].color;
      
      const endAngle = (prob / 100) * Math.PI * 2 - Math.PI / 2;
      
      // Draw background circle
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 10;
      ctx.stroke();
      
      // Draw prob arc
      ctx.beginPath();
      ctx.arc(cx, cy, r, -Math.PI / 2, endAngle);
      ctx.strokeStyle = c1;
      ctx.lineWidth = 10;
      ctx.stroke();
      
      // Draw inverse arc
      ctx.beginPath();
      ctx.arc(cx, cy, r, endAngle, Math.PI * 1.5);
      ctx.strokeStyle = c2;
      ctx.lineWidth = 10;
      ctx.stroke();
    }
    
    return { init };
  })();

  // --- 7. Scroll Reveal ---
  const ScrollReveal = (function() {
    function init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add('is-visible');
            
            if (el.classList.contains('stagger-children')) {
              gsap.fromTo(el.children, 
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power2.out' }
              );
            }
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.2 });
      
      document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
    }
    return { init };
  })();

  // --- 8. Stat Module Hover Effects ---
  const StatHover = (function() {
    function init() {
      document.querySelectorAll('.stat-module').forEach(mod => {
        mod.addEventListener('mousemove', function(e) {
          const rect = this.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          
          const rotX = ((y / rect.height) - 0.5) * -10;
          const rotY = ((x / rect.width) - 0.5) * 10;
          
          gsap.to(this, {
            rotationX: rotX,
            rotationY: rotY,
            transformPerspective: 500,
            ease: 'power1.out',
            duration: 0.3
          });
        });
        
        mod.addEventListener('mouseleave', function() {
          gsap.to(this, {
            rotationX: 0,
            rotationY: 0,
            ease: 'power3.out',
            duration: 0.6
          });
        });
      });
    }
    return { init };
  })();

  // --- 9. Micro-interactions ---
  function createRipple(element) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    element.appendChild(ripple);
    
    // Position it
    ripple.style.position = 'absolute';
    ripple.style.background = 'rgba(255,255,255,0.3)';
    ripple.style.borderRadius = '50%';
    ripple.style.pointerEvents = 'none';
    ripple.style.width = '100px';
    ripple.style.height = '100px';
    ripple.style.left = '50%';
    ripple.style.top = '50%';
    ripple.style.transform = 'translate(-50%, -50%) scale(0)';
    
    gsap.to(ripple, {
      scale: 3,
      opacity: 0,
      duration: 0.6,
      onComplete: () => ripple.remove()
    });
  }

  const CountUp = (function() {
    function init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseInt(el.getAttribute('data-target') || '0', 10);
            let obj = { val: 0 };
            
            gsap.to(obj, {
              val: target,
              duration: 1.5,
              ease: 'power3.out',
              onUpdate: () => { el.textContent = Math.round(obj.val); }
            });
            
            observer.unobserve(el);
          }
        });
      });
      
      document.querySelectorAll('.count-up').forEach(el => observer.observe(el));
    }
    return { init };
  })();

  // --- 10. Sound Engine ---
  const SoundEngine = (function() {
    function initAudio() {
      if (!audioContext) {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (AudioContext) audioContext = new AudioContext();
      }
    }
    
    function playTone(heroId) {
      if (!window.DC.audioEnabled || !audioContext) return;
      if (audioContext.state === 'suspended') audioContext.resume();
      if (!heroId) return; // Silent on deselect
      
      const osc = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      osc.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      const now = audioContext.currentTime;
      
      if (heroId === 'batman') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(800, now);
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (heroId === 'superman') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, now);
        gainNode.gain.setValueAtTime(0.2, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (heroId === 'flash') {
        // White noise burst
        const bufferSize = audioContext.sampleRate * 0.1; // 100ms
        const buffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = Math.random() * 2 - 1;
        }
        const noiseSource = audioContext.createBufferSource();
        noiseSource.buffer = buffer;
        
        // Simple bandpass filter for crackle
        const filter = audioContext.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1000;
        
        noiseSource.connect(filter);
        filter.connect(gainNode);
        
        gainNode.gain.setValueAtTime(0.1, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        
        noiseSource.start(now);
      }
    }
    
    // User gesture needed for audio context start
    document.addEventListener('click', initAudio, { once: true });
    
    return { playTone };
  })();

  // --- 11. Initialization ---
  function init() {
    // Check if compare section is in DOM
    const compareSection = document.querySelector('.compare');
    if (!compareSection) return;
    
    // Global Mouse Tracking
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.normalizedX = (mouse.x / window.innerWidth) * 2 - 1;
      mouse.normalizedY = -(mouse.y / window.innerHeight) * 2 + 1;
    });

    // Determine Active State
    const checkActiveState = () => {
      const wasActive = isCompareActive;
      isCompareActive = compareSection.classList.contains('is-active');
      
      if (isCompareActive && !wasActive) {
        ParticleSystem.start();
        
        // Force reveal all elements since IntersectionObserver can't detect
        // elements that were inside a display:none container
        setTimeout(() => {
          compareSection.querySelectorAll('.reveal-on-scroll').forEach((el, i) => {
            setTimeout(() => {
              el.classList.add('is-visible');
              if (el.classList.contains('stagger-children') && typeof gsap !== 'undefined') {
                gsap.fromTo(el.children,
                  { y: 30, opacity: 0 },
                  { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power2.out' }
                );
              }
            }, i * 200);
          });
          
          // Force-trigger energy bar animations
          compareSection.querySelectorAll('.stat-module').forEach(module => {
            if (module.getAttribute('data-animated') !== 'true') {
              setTimeout(() => EnergyBars.animateModule(module), 600);
            }
          });
          
          // Redraw radar chart and battle wheel when visible
          if (RadarChart.redraw) RadarChart.redraw();
          if (BattleSimulator.redraw) BattleSimulator.redraw();
        }, 100);
      } else if (!isCompareActive && wasActive) {
        ParticleSystem.stop();
      }
    };
    
    // For standalone testing, if the class isn't toggled dynamically, just set it
    // Or observe it:
    const observer = new MutationObserver(checkActiveState);
    observer.observe(compareSection, { attributes: true, attributeFilter: ['class'] });
    
    // Initial check
    checkActiveState();
    
    // Initialize Submodules
    ParticleSystem.init();
    PerspectiveTilt.init();
    HeroSelection.init();
    EnergyBars.init();
    RadarChart.init();
    BattleSimulator.init();
    ScrollReveal.init();
    StatHover.init();
    CountUp.init();

  }

  // Register public API
  window.DC.CompareHeroes = {
    init: init
  };

  // Auto-init on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
