(function() {
  // V2.0 Modular Logic
  
  // ----------------------------------------------------
  // 1. Programmatic Audio Synthesizer Engine
  // ----------------------------------------------------
  let audioCtx = null;
  let isMuted = true;
  let activeAmbience = null; // Current background ambient sound source
  
  function getAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    return audioCtx;
  }
  
  // Play short click sound
  function playClickSound() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.12);
    
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  }
  
  // Play short hover tick sound
  function playTickSound() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.05);
    
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  }

  // Play flight sweep sound (Superman Flight)
  function playFlightSound() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 1.2);
    osc.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 2.0);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(200, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 1.2);
    
    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.5);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 2.0);
  }

  // Low humming energy sound (synthesized speed force sound)
  let activeHumNode = null;
  function playHumSound() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    
    stopHumSound();
    
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(55, ctx.currentTime);
    osc1.frequency.linearRampToValueAtTime(110, ctx.currentTime + 3.0);
    
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(55.5, ctx.currentTime);
    osc2.frequency.linearRampToValueAtTime(111, ctx.currentTime + 3.0);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(120, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 3.0);
    
    gain.gain.setValueAtTime(0.01, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 1.5);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4.5);
    
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    
    osc1.start();
    osc2.start();
    
    osc1.stop(ctx.currentTime + 4.5);
    osc2.stop(ctx.currentTime + 4.5);
    
    activeHumNode = { osc1, osc2, gain };
  }
  
  function stopHumSound() {
    if (activeHumNode) {
      try {
        activeHumNode.osc1.stop();
        activeHumNode.osc2.stop();
      } catch(e) {}
      activeHumNode = null;
    }
  }
  
  // Electric sparks cracking sound
  function playCrackSound() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1200, ctx.currentTime);
    osc.frequency.setValueAtTime(100, ctx.currentTime + 0.05);
    osc.frequency.setValueAtTime(1800, ctx.currentTime + 0.1);
    osc.frequency.setValueAtTime(50, ctx.currentTime + 0.15);
    
    gain.gain.setValueAtTime(0.28, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  }
  
  // Massive lightning strike sound
  function playStrikeSound() {
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(60, ctx.currentTime);
    osc1.frequency.exponentialRampToValueAtTime(10, ctx.currentTime + 1.2);
    
    gain1.gain.setValueAtTime(0.68, ctx.currentTime);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start();
    osc1.stop(ctx.currentTime + 1.2);
    
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(2000, ctx.currentTime);
    osc2.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.45);
    
    gain2.gain.setValueAtTime(0.25, ctx.currentTime);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
    
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start();
    osc2.stop(ctx.currentTime + 0.45);
  }

  // Bind audio to DC namespace for transitions coordination
  window.DC = window.DC || {};
  window.DC.AudioEngine = {
    playHumSound,
    stopHumSound,
    playCrackSound,
    playStrikeSound
  };

  // Start background loop ambience
  function startAmbience(type) {
    stopAmbience();
    if (isMuted) return;
    const ctx = getAudioContext();
    if (!ctx) return;
    
    const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1; // white noise
    }
    
    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;
    
    const filter = ctx.createBiquadFilter();
    const mainGain = ctx.createGain();
    
    if (type === 'batman') {
      // Deep low-pass filter for rain rumbling
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(250, ctx.currentTime);
      mainGain.gain.setValueAtTime(0.15, ctx.currentTime);
    } else if (type === 'superman') {
      // Bandpass for high whistling wind
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(450, ctx.currentTime);
      filter.Q.setValueAtTime(2.0, ctx.currentTime);
      mainGain.gain.setValueAtTime(0.08, ctx.currentTime);
    } else if (type === 'flash') {
      // High-frequency buzzing hum for the Speed Force
      filter.type = 'peaking';
      filter.frequency.setValueAtTime(350, ctx.currentTime);
      filter.Q.setValueAtTime(4.0, ctx.currentTime);
      mainGain.gain.setValueAtTime(0.08, ctx.currentTime);
    }
    
    whiteNoise.connect(filter);
    filter.connect(mainGain);
    mainGain.connect(ctx.destination);
    
    whiteNoise.start();
    
    activeAmbience = {
      source: whiteNoise,
      gainNode: mainGain
    };
  }
  
  function stopAmbience() {
    if (activeAmbience) {
      try {
        activeAmbience.source.stop();
      } catch(e) {}
      activeAmbience = null;
    }
  }
  
  // Setup audio toggle button listeners
  function setupAudioController() {
    const btn = document.querySelector("#audio-toggle");
    const indicator = document.querySelector("#audio-icon-indicator");
    if (!btn) return;
    
    btn.addEventListener("click", () => {
      isMuted = !isMuted;
      if (isMuted) {
        indicator.classList.remove("speaker-active");
        indicator.classList.add("speaker-muted");
        stopAmbience();
      } else {
        indicator.classList.remove("speaker-muted");
        indicator.classList.add("speaker-active");
        
        // Start Audio Context if suspended
        const ctx = getAudioContext();
        if (ctx && ctx.state === 'suspended') {
          ctx.resume();
        }
        
        // Play instant verification snap
        playClickSound();
        
        // Sync ambience with currently active screen state
        const stateName = window.DC && window.DC.SceneManager ? window.DC.SceneManager.getState() : 'home';
        if (stateName === 'batman' || stateName === 'superman') {
          startAmbience(stateName);
        }
      }
    });
    
    // Bind sounds to button and card hovers/clicks
    document.body.addEventListener("click", (e) => {
      if (e.target.closest("button") || e.target.closest(".hero-card") || e.target.closest(".story-card") || e.target.closest(".v2-suit-card") || e.target.closest(".v2-rogue-card") || e.target.closest(".v2-movie-card") || e.target.closest(".v2-comic-card")) {
        playClickSound();
      }
    });
    
    document.body.addEventListener("pointerenter", (e) => {
      if (e.target.closest("button") || e.target.closest(".hero-card") || e.target.closest(".story-card") || e.target.closest(".v2-suit-card") || e.target.closest(".v2-movie-card") || e.target.closest(".v2-comic-card")) {
        playTickSound();
      }
    }, true);
  }
  
  // Hook state transitions to trigger ambiences
  if (window.DC && window.DC.SceneManager) {
    const originalSwitchState = window.DC.SceneManager.switchState;
    window.DC.SceneManager.switchState = function(newState) {
      originalSwitchState(newState);
      if (newState === 'batman' || newState === 'superman' || newState === 'flash') {
        startAmbience(newState);
      } else {
        stopAmbience();
      }
    };
  }

  // ----------------------------------------------------
  // 2. Interactive SVG Map Zoom & Sidebars
  // ----------------------------------------------------
  const locationData = {
    gotham: {
      manor: {
        title: "Wayne Manor",
        coords: "GPS COORDS // 40.7580° N, 73.9855° W",
        desc: "The ancestral home of the Wayne family. Built in the late 19th century, it stands as a symbol of Gotham's aristocratic heritage, built over the limestone caverns that hide Gotham's greatest secrets."
      },
      cave: {
        title: "The Batcave",
        coords: "TENSION ENVELOPE // LEVEL 3 SECURE SUBSTRUCTURE",
        desc: "The subterranean headquarters of Batman. Houses the tactical computer database, suit vault array, forensic crime laboratory, and the fleet of tactical vehicles. Closed network security matrix."
      },
      arkham: {
        title: "Arkham Asylum",
        coords: "FEDERAL SANCTION // MAX SECURITY PENITENTIARY",
        desc: "A fortress-like psychiatric facility located on the outskirts of Gotham. Houses the city's most criminally insane and volatile rogues, including the Joker, Bane, and Scarecrow."
      },
      tower: {
        title: "Wayne Tower",
        coords: "GPS COORDS // Central Business Plaza, District 1",
        desc: "The corporate heart of Wayne Enterprises. Standing at the center of Gotham's skyline, this architectural masterpiece houses R&amp;D nodes, strategic planning offices, and defensive arrays."
      },
      alley: {
        title: "Crime Alley",
        coords: "CRIME RECORD // Sector 4 Park Row District",
        desc: "Formerly Park Row, this quiet street became the birthplace of the Dark Knight when Thomas and Martha Wayne were murdered here in front of their son Bruce. A sacred point of tragedy."
      },
      chemicals: {
        title: "Ace Chemicals",
        coords: "HAZARDOUS GRID // Industrial Sector Island",
        desc: "A derelict industrial chemical refinery. The site of a fateful confrontation where an unidentified criminal fell into a vat of volatile acid, emerging as the Clown Prince of Crime."
      },
      gcpd: {
        title: "GCPD Headquarters",
        coords: "POLICE SECTOR // Central Precinct District",
        desc: "The nerve center of Gotham law enforcement. The rooftop houses the Bat-Signal searchlight, representing a shaky alliance between Commissioner James Gordon and the caped vigilante."
      }
    },
    metropolis: {
      planet: {
        title: "The Daily Planet",
        coords: "METRO GRID // 100 Broadway Boulevard",
        desc: "One of Metropolis' oldest and most respected newspaper agencies. Clark Kent, Lois Lane, and Perry White report here, fighting for truth and integrity in journalism."
      },
      lexcorp: {
        title: "LexCorp Plaza",
        coords: "SECURITY MATRIX // Sector A Corporate HQ",
        desc: "The global headquarters of LexCorp. A soaring, high-tech monolith housing the laboratories, weapons development cells, and private offices of billionaire Lex Luthor."
      },
      smallville: {
        title: "Smallville Town",
        coords: "KANSAS REGION // Out of Grid Coordinates",
        desc: "A quiet farming community in Kansas where the rocket ship containing Kal-El crashed, and where Clark Kent learned the values of humility, humanity, and hope."
      },
      fortress: {
        title: "Fortress of Solitude",
        coords: "CRYSTAL MATRIX // Polar Ice Cap Grid",
        desc: "A massive crystal dome hidden deep inside the Arctic circle. Created using Kryptonian Sunstone crystals, it houses the archives of Krypton and the consciousness of Jor-El."
      },
      farm: {
        title: "Kent Farm",
        coords: "REGIONAL DATA // Smallville Route 6 Rural Road",
        desc: "The historic family farm of Jonathan and Martha Kent. Clark Kent's childhood home, serving as a sanctuary of peace where he returned to ground his identity."
      },
      hall: {
        title: "Hall of Justice",
        coords: "TACTICAL COORDS // Washington Plaza Main Deck",
        desc: "The public headquarters of the Justice League. Designed to foster trust between the global community and metahumans, housing defensive platforms and monitoring bays."
      }
    },
    flash: {
      "star-labs": {
        title: "S.T.A.R. Labs",
        coords: "GPS COORDS // 42.2758° N, 83.0035° W",
        desc: "Scientific and Technological Advanced Research Laboratories. The birthplace of The Flash's super speed and the central operations base for Team Flash. Houses the particle accelerator matrix."
      },
      "ccpd": {
        title: "Central City Police Department",
        coords: "POLICE PRECINCT // Sector 2 Central District",
        desc: "The law enforcement headquarters of Central City. Barry Allen operates here as a forensic scientist, solving crimes by day and protecting the city as The Flash by night."
      },
      "museum": {
        title: "The Flash Museum",
        coords: "CIVIC BUILD // 500 Speedster Boulevard",
        desc: "A public monument dedicated to Central City's scarlet speedster. Houses replicas of his suits, archives of his greatest battles, and historical exhibits celebrating the Speed Force."
      },
      "barry-lab": {
        title: "Barry Allen's Forensic Lab",
        coords: "CRIME SCAN // CCPD Substructure Level 3",
        desc: "The crime laboratory where Barry Allen was struck by a dark matter lightning bolt, spilling volatile chemicals and connecting him to the Speed Force."
      },
      "speed-portal": {
        title: "Speed Force Portal",
        coords: "TEMPORAL HORIZON // Chrono-Matrix Coordinates",
        desc: "A localized inter-dimensional tear where the Speed Force bleeds into reality. Used by Barry Allen to travel back in time or cross multiverse boundaries."
      },
      "iron-heights": {
        title: "Iron Heights Prison",
        coords: "MAX SECURITY // Out of City Boundary",
        desc: "A high-security prison constructed to house Central City's most dangerous metahumans. Warded by specialized power-dampening fields."
      },
      "west-house": {
        title: "The West Household",
        coords: "GPS COORDS // 1424 Maple Street",
        desc: "The childhood home of Barry Allen and Iris West, raised by Detective Joe West. Stands as the emotional core and sanctuary of Barry's human identity."
      }
    }
  };

  function setupInteractiveMaps() {
    setupMap("gotham", "gotham-svg-root", "gotham-details-panel");
    setupMap("metropolis", "metro-svg-root", "metro-details-panel");
    setupMap("flash", "flash-svg-root", "flash-details-panel");
  }

  function setupMap(mapId, svgId, detailsId) {
    const svg = document.getElementById(svgId);
    const details = document.getElementById(detailsId);
    if (!svg || !details) return;
    
    const pins = svg.querySelectorAll(".map-pin");
    pins.forEach(pin => {
      pin.addEventListener("click", () => {
        const loc = pin.dataset.loc;
        const data = locationData[mapId][loc];
        if (!data) return;
        
        // Play sweep sound
        playClickSound();
        
        // Extract pin coordinates to zoom map canvas
        const matrix = pin.getAttribute("transform");
        const match = /translate\(([^,]+),\s*([^)]+)\)/.exec(matrix);
        let tx = 0, ty = 0;
        if (match) {
          tx = parseFloat(match[1]);
          ty = parseFloat(match[2]);
        }
        
        // Zoom and center map canvas using GSAP
        gsap.to(svg, {
          scale: 1.8,
          x: (400 - tx) * 1.8,
          y: (250 - ty) * 1.8,
          duration: 1.4,
          ease: "power3.out"
        });
        
        // Fade in details panel
        details.innerHTML = `
          <h5>${data.title}</h5>
          <p>${data.desc}</p>
          <span class="map-coordinate">${data.coords}</span>
        `;
        gsap.fromTo(details, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" });
        
        // Highlight active pin
        pins.forEach(p => p.querySelector(".pin-dot").setAttribute("fill", mapId === "gotham" ? "#f5c95a" : "#4296f5"));
        pin.querySelector(".pin-dot").setAttribute("fill", "#ffffff");
      });
    });
    
    // Reset zoom on clicking map canvas background
    svg.addEventListener("click", (e) => {
      if (e.target === svg || e.target.tagName === 'path' || e.target.tagName === 'line') {
        gsap.to(svg, { scale: 1, x: 0, y: 0, duration: 1.2, ease: "power2.out" });
        pins.forEach(p => p.querySelector(".pin-dot").setAttribute("fill", mapId === "gotham" ? "#f5c95a" : "#4296f5"));
        details.innerHTML = "";
      }
    });
  }

  // ----------------------------------------------------
  // 3. Stats Radial Progress Draw Triggers
  // ----------------------------------------------------
  function animateStatsGauges(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    const gauges = container.querySelectorAll(".v2-stat-gauge");
    gauges.forEach(gauge => {
      const val = parseInt(gauge.dataset.value) || 0;
      const fillCircle = gauge.querySelector(".gauge-fill");
      if (fillCircle) {
        // SVG circle with radius 42 has circumferece 2 * pi * 42 = 263.89
        const dashOffset = 264 - (264 * val) / 100;
        gsap.to(fillCircle, {
          strokeDashoffset: dashOffset,
          duration: 1.8,
          ease: "power2.out"
        });
      }
    });
  }
  
  function setupStatsObserver() {
    const options = { threshold: 0.35 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStatsGauges(entry.target.id);
          observer.unobserve(entry.target); // Animate only once
        }
      });
    }, options);
    
    const bStats = document.getElementById("batman-stats-container");
    const sStats = document.getElementById("superman-stats-container");
    const fStats = document.getElementById("flash-stats-container");
    if (bStats) observer.observe(bStats);
    if (sStats) observer.observe(sStats);
    if (fStats) observer.observe(fStats);
  }

  // ----------------------------------------------------
  // 4. Comparison Page Progress Bars
  // ----------------------------------------------------
  function animateCompareBars() {
    const compareSection = document.querySelector("#compare");
    if (!compareSection) return;
    
    const rows = compareSection.querySelectorAll(".compare__row");
    
    ScrollTrigger.create({
      trigger: compareSection,
      start: "top 45%",
      onEnter: () => {
        rows.forEach(row => {
          const bars = row.querySelectorAll(".bar");
          bars.forEach(bar => {
            const val = bar.style.getPropertyValue("--val");
            // Set width to trigger CSS transitions or animate via GSAP
            gsap.to(bar.querySelector("::before") || bar, {
              width: val,
              duration: 1.5,
              ease: "power2.out"
            });
          });
        });
      }
    });
  }

  // ----------------------------------------------------
  // 5. Tech Detail Modals popup system
  // ----------------------------------------------------
  const modalContentData = {
    // Batman Timelines
    "bat-comic-1939": {
      title: "Detective Comics #27",
      sub: "1939 // Historic Debut",
      desc: "The comic book issue that changed pop culture forever. In the story 'The Case of the Chemical Syndicate', written by Bill Finger and drawn by Bob Kane, Batman makes his first appearance. Introducing Commissioner Gordon, the utility belt, and the dark noir aesthetic of Gotham.",
      spec: "Writer: <strong>Bill Finger</strong> // Artist: <strong>Bob Kane</strong> // Market Value: <strong>$1.5M+ (Mint)</strong>"
    },
    "bat-tv-1966": {
      title: "Batman TV Series",
      sub: "1966 - 1968 // Pop Culture Boom",
      desc: "Starring Adam West as Batman and Burt Ward as Robin. Known for its campy humor, pop-art style fight cards ('BAM!', 'POW!'), catchy theme tune, and star-studded villains league. It saved Detective Comics from cancellation and generated global Batmania.",
      spec: "Producer: <strong>William Dozier</strong> // Theme: <strong>Neal Hefti</strong> // Network: <strong>ABC</strong>"
    },
    "bat-movie-1989": {
      title: "Batman (1989)",
      sub: "Tim Burton Classic Film",
      desc: "Michael Keaton portrays Bruce Wayne with Jack Nicholson delivering an unforgettable, Oscar-winning portrayal of the Joker. Burton's dark gothic Gotham City set design won awards and redefined modern cinema box-office blocks.",
      spec: "Director: <strong>Tim Burton</strong> // Score: <strong>Danny Elfman</strong> // IMDb: <strong>7.5</strong>"
    },
    "bat-movie-2005": {
      title: "Batman Begins",
      sub: "2005 // The Dark Knight Origin",
      desc: "Christopher Nolan resets the franchise, taking inspiration from *Batman: Year One*. Focuses on Bruce Wayne's fear, training under Ra's al Ghul, and his battle with the League of Shadows and Scarecrow. Sets a gritty, hyper-realistic tone.",
      spec: "Director: <strong>Christopher Nolan</strong> // Bruce Wayne: <strong>Christian Bale</strong> // IMDb: <strong>8.2</strong>"
    },
    "bat-movie-2008": {
      title: "The Dark Knight",
      sub: "2008 // The Masterpiece",
      desc: "Widely regarded as the greatest superhero film ever made. Heath Ledger delivers a legendary, posthumous Academy Award-winning performance as the Joker, pushing Batman to his moral limits as Gotham burns.",
      spec: "Director: <strong>Christopher Nolan</strong> // Joker: <strong>Heath Ledger</strong> // IMDb: <strong>9.0</strong>"
    },
    "bat-movie-2012": {
      title: "The Dark Knight Rises",
      sub: "2012 // The Legend Ends",
      desc: "Eight years after the events of *The Dark Knight*, a physically broken Bruce Wayne must escape a legendary prison pit to save Gotham from Tom Hardy's brutal revolutionist Bane and Anne Hathaway's Catwoman.",
      spec: "Director: <strong>Christopher Nolan</strong> // Bane: <strong>Tom Hardy</strong> // IMDb: <strong>8.4</strong>"
    },
    "bat-movie-2022": {
      title: "The Batman",
      sub: "2022 // Detective Noir Rebirth",
      desc: "Matt Reeves directs Robert Pattinson in his second year as a vigilante. Under the rainy, corrupted neon lights of Gotham, Batman hunts the Riddler—a serial killer targeting Gotham's corrupt political elite.",
      spec: "Director: <strong>Matt Reeves</strong> // Riddler: <strong>Paul Dano</strong> // IMDb: <strong>7.8</strong>"
    },
    
    // Superman Timelines
    "sup-comic-1938": {
      title: "Action Comics #1",
      sub: "1938 // Birth of Superheroes",
      desc: "Jerry Siegel and Joe Shuster introduce Kal-El, Clark Kent, and Lois Lane. The cover showing Superman lifting a green car remains the most famous, iconic illustration in comic book history, kicking off the golden age.",
      spec: "Writer: <strong>Jerry Siegel</strong> // Artist: <strong>Joe Shuster</strong> // Market Value: <strong>$6.0M+ (Highest Recorded)</strong>"
    },
    "sup-movie-1978": {
      title: "Superman: The Movie",
      sub: "1978 // Cinematic Pioneer",
      desc: "Christopher Reeve defines the character with warmth, sincerity, and iconic charm. Donner's tagline 'You will believe a man can fly' was backed by state-of-the-art visual effects and John Williams' legendary marching theme.",
      spec: "Director: <strong>Richard Donner</strong> // Score: <strong>John Williams</strong> // Lex Luthor: <strong>Gene Hackman</strong>"
    },
    "sup-tv-2001": {
      title: "Smallville TV Series",
      sub: "2001 - 2011 // No Tights, No Flights",
      desc: "Tom Welling portrays teenage Clark Kent discovering his Kryptonian heritage, navigating high school drama in Kansas, and managing his complex early friendship/rivalry with Lex Luthor (Michael Rosenbaum).",
      spec: "Creators: <strong>Alfred Gough, Miles Millar</strong> // Seasons: <strong>10 (218 Episodes)</strong>"
    },
    "sup-movie-2013": {
      title: "Man of Steel",
      sub: "2013 // Modern Reimagining",
      desc: "Zack Snyder directs Henry Cavill in a sci-fi heavy, visually stunning origin story. Focuses on Kal-El's birth on a dying Krypton, his wandering search on Earth, and his epic city-destroying battle with General Zod.",
      spec: "Director: <strong>Zack Snyder</strong> // Zod: <strong>Michael Shannon</strong> // IMDb: <strong>7.1</strong>"
    },
    "sup-movie-2016": {
      title: "Batman v Superman",
      sub: "2016 // Ultimate Clash",
      desc: "Clark Kent's actions in Metropolis lead Bruce Wayne to see him as an existential threat. Lex Luthor orchestrates a gladiator duel between them, culminating in the birth of Doomsday and the Trinity assembly.",
      spec: "Director: <strong>Zack Snyder</strong> // Batman: <strong>Ben Affleck</strong> // IMDb: <strong>6.5</strong>"
    },
    "sup-movie-2021": {
      title: "Zack Snyder's Justice League",
      sub: "2021 // The Resurrection",
      desc: "Superman is resurrected from death using the Mother Box to save the Earth from Steppenwolf. Dressed in the black solar suit, his return is a majestic showcase of hope and power.",
      spec: "Director: <strong>Zack Snyder</strong> // Run Time: <strong>242 Min</strong> // IMDb: <strong>8.0</strong>"
    },
    
    // Batman Suits
    "keaton89": {
      title: "The Burton Suit",
      sub: "Michael Keaton // 1989",
      desc: "A bold departure from comic fabrics. Timm and Burton constructed the suit entirely out of black polyurethane rubber. Because the cowl was molded to the shoulders, Keaton could not turn his neck—forcing him to execute the famous shoulder-pivot 'Bat-turn'.",
      spec: "Material: <strong>Molded Polyurethane</strong> // Cap: <strong>Faux leather fabric</strong>"
    },
    "kilmer95": {
      title: "The Sonar Plated Suit",
      sub: "Val Kilmer // 1995",
      desc: "The climax suit of *Batman Forever*. Features metallic dark grey armor plates without ribs, integrated sonar visual display lenses that slide over the eyes, and a sleek utility belt buckle housing a tracking beacon.",
      spec: "Weapon: <strong>Sonar Cowl Lenses</strong> // Coating: <strong>Graphite metallic</strong>"
    },
    "clooney97": {
      title: "The Panther suit",
      sub: "George Clooney // 1997",
      desc: "Known for its sculpted muscle anatomy and dark blue/black chrome highlights. Designed for high toy-shelf appeal, it stands as an artifact of the late 90s superhero costume era.",
      spec: "Material: <strong>Chrome liquid latex</strong> // Tone: <strong>Midnight blue</strong>"
    },
    "bale08": {
      title: "The Tactical Mesh",
      sub: "Christian Bale // 2008",
      desc: "Designed by Lindy Hemming to address Bale's neck flexibility concerns. Constructed from 110 separate segmented armor parts mounted on a breathable mesh weave. Cowl features retractable sonar lenses.",
      spec: "Weight: <strong>22 Lbs</strong> // Cowl: <strong>Separate flexible collar</strong>"
    },
    "affleck16": {
      title: "The Mech & Carbon weave",
      sub: "Ben Affleck // 2016",
      desc: "A battle-hardened fabric costume constructed out of carbon fiber weave, over laid on simulated muscle frames. Cowl integrates an internal voice modulator and titanium alloy plating under the ears.",
      spec: "Cowl: <strong>Kevlar-lined voice modulator</strong> // Shielding: <strong>Kryptonite gas proof</strong>"
    },
    "pattinson22": {
      title: "The Detective Gear",
      sub: "Robert Pattinson // 2022",
      desc: "A raw, combat-practical suit handcrafted by Bruce Wayne. The cowl is stitched leather, the collar provides ballistic neck protection, and the chest bat-shield is actually a removable tactical knife forged from the gun that killed Bruce's parents.",
      spec: "Chest Shield: <strong>Removable tactical steel knife</strong> // Cape: <strong>Parachute wingsuit</strong>"
    },

    // Superman Suits
    "reeve78": {
      title: "The Donner Classic",
      sub: "Christopher Reeve // 1978",
      desc: "The definitive comic costume. A bright sky-blue spandex bodysuit with red trunks, a yellow belt, and a custom wool-knit cape that sat securely on the shoulders. Simple, timeless, and heroic.",
      spec: "Material: <strong>Spandex &amp; Wool knit</strong> // Trunks: <strong>Classic red cloth</strong>"
    },
    "routh06": {
      title: "The Returns suit",
      sub: "Brandon Routh // 2006",
      desc: "Features a modern, deeper red and blue textured athletic fabric bodysuit. Cape is rubberized, and the chest S-shield is smaller, molded out of 3D polyurethane containing thousands of microscopic S-logos.",
      spec: "Cape: <strong>Textured rubberized latex</strong> // Shield: <strong>Micro S-logo weave</strong>"
    },
    "cavill13": {
      title: "The Kryptonian Skin",
      sub: "Henry Cavill // 2013",
      desc: "Designed as an undergarment worn under Kryptonian armor. Made of high-tech chainmail-textured mesh overlaying a chrome muscle suit. Omits the red trunks, emphasizing the alien heritage of the House of El.",
      spec: "Base: <strong>Textured mesh on chrome body</strong> // Accents: <strong>Gold belt loops</strong>"
    },
    "hoechlin21": {
      title: "The Arrowverse Suit",
      sub: "Tyler Hoechlin // 2021",
      desc: "Designed for modern television. Athletic textured weave featuring custom metal buckles that secure the cape to the shoulders, a cleaner S-shield graphic, and a streamlined beltless waistline.",
      spec: "Clasp: <strong>Shoulder buckle mounts</strong> // Shield: <strong>Flat vinyl print</strong>"
    },

    // Comics Batman
    "yearone": {
      title: "Batman: Year One",
      sub: "Frank Miller // 1987",
      desc: "Bruce Wayne returns to Gotham after years of training, raw and inexperienced. Simultaneously, Lt. James Gordon arrives at the corrupt GCPD. Their early struggles establish the dark detective grit of Gotham's crusade.",
      spec: "Writer: <strong>Frank Miller</strong> // Artist: <strong>David Mazzucchelli</strong>"
    },
    "killingjoke": {
      title: "The Killing Joke",
      sub: "Alan Moore // 1988",
      desc: "A dark psychological study. The Joker attempts to drive Commissioner Gordon insane to prove that 'one bad day' can break anyone, while revealing a tragic, potential origin story of the Joker himself.",
      spec: "Writer: <strong>Alan Moore</strong> // Artist: <strong>Brian Bolland</strong>"
    },
    "longhalloween": {
      title: "The Long Halloween",
      sub: "Jeph Loeb // 1996",
      desc: "In Batman's early career, a serial killer named Holiday murders members of the Falcone crime family on holidays. The mystery explores Harvey Dent's tragic descent into Two-Face and the rise of freaks.",
      spec: "Writer: <strong>Jeph Loeb</strong> // Artist: <strong>Tim Sale</strong>"
    },
    "courtowls": {
      title: "The Court of Owls",
      sub: "Scott Snyder // 2011",
      desc: "Batman discovers that a secret society, the Court of Owls, has ruled Gotham from the shadows for centuries. Using undead assassins called Talons, they launch an assault to break Batman's mind and city.",
      spec: "Writer: <strong>Scott Snyder</strong> // Artist: <strong>Greg Capullo</strong>"
    },

    // Comics Superman
    "action1": {
      title: "Action Comics #1",
      sub: "Jerry Siegel // 1938",
      desc: "The issue that started it all. Introducing Clark Kent, a champion of the oppressed who lifts cars, outruns trains, and battles corrupt politicians and slumlords. The foundation of modern mythology.",
      spec: "Writer: <strong>Jerry Siegel</strong> // Artist: <strong>Joe Shuster</strong>"
    },
    "allstar": {
      title: "All-Star Superman",
      sub: "Grant Morrison // 2005",
      desc: "A masterpiece of hope. Superman is overdosed with solar radiation and is dying. He spends his final days executing Twelve Labors, celebrating humanity, and reaffirming the core concept of hope.",
      spec: "Writer: <strong>Grant Morrison</strong> // Artist: <strong>Frank Quitely</strong>"
    },
    "kingdomcome": {
      title: "Kingdom Come",
      sub: "Mark Waid // 1996",
      desc: "A futuristic epic. An older, retired Superman returns to lead the Justice League when a new generation of reckless, violent metahumans bring the world to the brink of nuclear apocalypse.",
      spec: "Writer: <strong>Mark Waid</strong> // Artist: <strong>Alex Ross</strong>"
    },
    "birthright": {
      title: "Superman: Birthright",
      sub: "Mark Waid // 2003",
      desc: "An emotional origin retelling. Clark Kent wanders the globe as a reporter, finding his purpose, designing the symbol of hope, and arriving in Metropolis to earn the trust of a skeptical populace.",
      spec: "Writer: <strong>Mark Waid</strong> // Artist: <strong>Leinil Francis Yu</strong>"
    },
    
    // Flash Timelines
    "flash-comic-1940": {
      title: "Flash Comics #1",
      sub: "1940 // Jay Garrick Debuts",
      desc: "The comic book issue that introduced Jay Garrick, the Golden Age Flash. After inhaling hard water vapors, Garrick gains super speed, utilizing a metal helmet with wings inspired by the Roman god Mercury.",
      spec: "Writer: <strong>Gardner Fox</strong> // Artist: <strong>Harry Lampert</strong>"
    },
    "flash-comic-1956": {
      title: "Showcase #4",
      sub: "1956 // Barry Allen Debuts",
      desc: "Introducing Barry Allen, a forensic scientist who gains speed after a lightning bolt shatters chemicals in his lab. This issue marks the birth of the Silver Age of Comics and the modern mythology of The Flash.",
      spec: "Writer: <strong>Robert Kanigher</strong> // Artist: <strong>Carmine Infantino</strong>"
    },
    "flash-tv-1990": {
      title: "The Flash (1990 TV Series)",
      sub: "CBS television classic",
      desc: "Starring John Wesley Shipp as Barry Allen. Features a premium latex muscle suit designed by Stan Winston Studio, a memorable soundtrack composed by Danny Elfman, and classic comic villain fights.",
      spec: "Star: <strong>John Wesley Shipp</strong> // Theme: <strong>Danny Elfman</strong> // Episodes: <strong>22</strong>"
    },
    "flash-tv-2014": {
      title: "CW The Flash",
      sub: "2014 - 2023 // Arrowverse Cornerstone",
      desc: "Starring Grant Gustin as Barry Allen. The longest-running Arrowverse television series, exploring the particle accelerator explosion, speedster villains, time travel, and multiverse crises.",
      spec: "Star: <strong>Grant Gustin</strong> // Seasons: <strong>9 (184 Episodes)</strong> // IMDb: <strong>7.5</strong>"
    },
    "flash-movie-2017": {
      title: "Justice League (2017)",
      sub: "Cinematic Assemble",
      desc: "Ezra Miller portrays Barry Allen, recruited by Bruce Wayne to join the League against Steppenwolf. Barry's comedic energy and visual speed effects stand out as highlights of the battle.",
      spec: "Director: <strong>Zack Snyder</strong> // Barry Allen: <strong>Ezra Miller</strong> // IMDb: <strong>6.1</strong>"
    },
    "flash-movie-2023": {
      title: "The Flash (2023)",
      sub: "Andy Muschietti Film",
      desc: "Barry travels back in time to prevent his mother's murder, accidentally fracturing timeline streams. With the help of an older Batman (Michael Keaton) and Supergirl, he must heal the multiverse.",
      spec: "Director: <strong>Andy Muschietti</strong> // Batman: <strong>Michael Keaton</strong> // IMDb: <strong>6.7</strong>"
    },
    // Flash Suits
    "classic-comic": {
      title: "Classic Comic Suit",
      sub: "Jay Garrick & Barry Allen Era",
      desc: "Featuring the classic bright red bodysuit with yellow boots, wing ear pieces, and a circular lightning bolt emblem. Sleek, iconic, and designed for pure speed.",
      spec: "Material: <strong>Friction-resistant latex</strong> // Accessories: <strong>Yellow boots</strong>"
    },
    "cw-flash": {
      title: "CW Flash Suit",
      sub: "Grant Gustin // 2014-2023",
      desc: "Evolving from a dark red, thick leather tactical suit to a bright crimson athletic spandex weave featuring gold piping, streamlined cowl ears, and a gold emblem backing.",
      spec: "Version: <strong>Mark VIII (Season 9)</strong> // Fit: <strong>Body contour spandex</strong>"
    },
    "jl-suit": {
      title: "Justice League Suit",
      sub: "Ezra Miller // 2017",
      desc: "A custom prototype suit constructed out of heat-resistant space shuttle silica tiles, bound together by a web of high-tensile copper wire to contain build-up static electricity.",
      spec: "Weight: <strong>44 Lbs</strong> // Shielding: <strong>Ballistic and thermal friction proof</strong>"
    },
    "movie-suit": {
      title: "Multiverse Suit",
      sub: "The Flash (2023)",
      desc: "A futuristic suit forged by Bruce Wayne. Integrates active bio-luminescent fiber-optics that pulse with golden Speed Force energy when moving at super speed.",
      spec: "Tech: <strong>Bio-luminescent energy channels</strong> // Feature: <strong>Retractable eye shields</strong>"
    },
    "future-suit": {
      title: "Future Armor Suit",
      sub: "Chronological Friction Protection",
      desc: "A heavily reinforced metallic armor suit designed to shield the speedster from extreme gravitational stress and temporal friction when traveling through time streams.",
      spec: "Plate Coating: <strong>Titanium-cobalt weave</strong> // Weight: <strong>85 Lbs</strong>"
    },
    // Flash Movies
    "flash23": {
      title: "The Flash (2023)",
      sub: "Andy Muschietti Film",
      desc: "Barry travels back in time to prevent his mother's murder, accidentally fracturing timeline streams. With the help of an older Batman (Michael Keaton) and Supergirl, he must heal the multiverse.",
      spec: "Director: <strong>Andy Muschietti</strong> // Runtime: <strong>144 Min</strong> // IMDb: <strong>6.7</strong>"
    },
    "flash-jl17": {
      title: "Justice League (2017)",
      sub: "Zack Snyder Epic Assembly",
      desc: "Barry joins forces with Batman, Wonder Woman, Aquaman, and Cyborg to defend Earth. His super speed plays a key role in saving civilians and fighting Parademons.",
      spec: "Director: <strong>Zack Snyder</strong> // Runtime: <strong>120 Min</strong> // IMDb: <strong>6.1</strong>"
    },
    // Flash Comics
    "flashpoint": {
      title: "Flashpoint",
      sub: "Geoff Johns // 2011",
      desc: "Barry Allen wakes up in a distorted universe where his mother is alive, but the world is on the brink of war between Aquaman's Atlantis and Wonder Woman's Amazons. Barry must regain his speed to reset reality.",
      spec: "Writer: <strong>Geoff Johns</strong> // Artist: <strong>Andy Kubert</strong>"
    },
    "returnallen": {
      title: "The Return of Barry Allen",
      sub: "Mark Waid // 1993",
      desc: "Wally West is shocked when his mentor Barry Allen returns from the dead. However, Barry's increasingly erratic and hostile behavior leads Wally to discover it is actually Eobard Thawne in disguise.",
      spec: "Writer: <strong>Mark Waid</strong> // Artist: <strong>Greg LaRocque</strong>"
    },
    "rebirth": {
      title: "The Flash: Rebirth",
      sub: "Geoff Johns // 2009",
      desc: "Barry Allen returns from the Speed Force after his sacrifice in *Crisis on Infinite Earths*. He struggles to adjust to life while discovering that his return has corrupted the Speed Force itself.",
      spec: "Writer: <strong>Geoff Johns</strong> // Artist: <strong>Ethan Van Sciver</strong>"
    },
    "bornrun": {
      title: "Born to Run",
      sub: "Mark Waid // 1992",
      desc: "The definitive origin story of Wally West. Explores his summer with his aunt Iris and uncle Barry, how he gained his speedster abilities, and his early days as Kid Flash.",
      spec: "Writer: <strong>Mark Waid</strong> // Artist: <strong>Greg LaRocque</strong>"
    },
    "blitz": {
      title: "Blitz",
      sub: "Geoff Johns // 2003",
      desc: "Wally West faces a new, terrifying threat: Hunter Zolomon, who becomes the second Zoom. Zoom believes that to make Wally a better hero, he must suffer immense personal tragedy.",
      spec: "Writer: <strong>Geoff Johns</strong> // Artist: <strong>Scott Kolins</strong>"
    },
    "roguewar": {
      title: "Rogue War",
      sub: "Geoff Johns // 2005",
      desc: "A massive clash between Central City's classic Rogues led by Captain Cold, and the newer, lethal Rogues led by Top. Barry and Wally are caught in the middle of a city-wide war zone.",
      spec: "Writer: <strong>Geoff Johns</strong> // Artist: <strong>Howard Porter</strong>"
    }
  };
  
  function setupModals() {
    const modal = document.getElementById("v2-detail-modal");
    const body = document.getElementById("v2-modal-body");
    const closeBtn = modal ? modal.querySelector(".v2-modal-close") : null;
    const backdrop = modal ? modal.querySelector(".v2-modal-backdrop") : null;
    
    if (!modal || !body) return;
    
    function openModal(key) {
      const data = modalContentData[key];
      if (!data) return;
      
      let themeColor = "var(--v2-flash-gold)";
      if (key.startsWith('bat')) {
        themeColor = "var(--v2-gold)";
      } else if (key.startsWith('sup') || key.startsWith('mos') || key.startsWith('action') || key.startsWith('all') || key.startsWith('king') || key.startsWith('birth') || key.startsWith('reeve') || key.startsWith('routh') || key.startsWith('cavill') || key.startsWith('hoech')) {
        themeColor = "var(--v2-blue)";
      }
      
      body.innerHTML = `
        <h4>${data.title}</h4>
        <div class="modal-sub" style="--accent: ${themeColor}">${data.sub}</div>
        <p>${data.desc}</p>
        <div class="modal-spec">${data.spec}</div>
      `;
      
      modal.classList.add("is-active");
      modal.setAttribute("aria-hidden", "false");
    }
    
    function closeModal() {
      modal.classList.remove("is-active");
      modal.setAttribute("aria-hidden", "true");
    }
    
    // Bind timeline details buttons
    document.querySelectorAll("[data-details]").forEach(btn => {
      btn.addEventListener("click", () => openModal(btn.dataset.details));
    });
    
    // Bind suit examine buttons
    document.querySelectorAll("[data-suit-info]").forEach(btn => {
      btn.addEventListener("click", () => openModal(btn.dataset.suit-info));
    });
    
    // Bind movie posters click
    document.querySelectorAll("[data-movie]").forEach(card => {
      card.addEventListener("click", () => openModal(card.dataset.movie));
    });

    // Bind comic synopses click
    document.querySelectorAll("[data-comic-open]").forEach(btn => {
      btn.addEventListener("click", () => openModal(btn.dataset.comicOpen));
    });
    
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);
  }

  // ----------------------------------------------------
  // 6. Easter Eggs (Shortcuts, Double clicks, HUD modes)
  // ----------------------------------------------------
  
  // Double-click moon -> 3D flock of bats fly across Gotham
  function setupMoonEasterEgg() {
    const moon = document.querySelector(".moon");
    if (!moon) return;
    
    moon.addEventListener("dblclick", () => {
      triggerFlock("bat");
    });
  }

  // Double-click Superman symbol -> cape animation / sound
  function setupSupermanSymbolEasterEgg() {
    const flare = document.querySelector(".solar-flare");
    if (!flare) return;
    
    flare.addEventListener("dblclick", () => {
      triggerFlock("bird");
    });
    
    // Single click sun -> brighten sun disk temporarily
    flare.addEventListener("click", () => {
      if (window.DC && window.DC.Lighting && typeof window.DC.Lighting.triggerSunburst === 'function') {
        playFlightSound();
        window.DC.Lighting.triggerSunburst(true);
        setTimeout(() => {
          // Restore normal intensity
          const current = window.DC.SceneManager.getState();
          if (current !== 'superman') {
            window.DC.Lighting.triggerSunburst(false);
          }
        }, 3000);
      }
    });
  }
  
  // Create drifting 3D bats/birds divs that fly horizontally
  function triggerFlock(type) {
    const parent = document.querySelector(type === 'bat' ? '#batman' : '#superman');
    if (!parent) return;
    
    playFlightSound();
    
    for (let i = 0; i < 24; i++) {
      const el = document.createElement("div");
      el.className = "v2-easter-wing";
      el.style.position = "absolute";
      el.style.zIndex = "4";
      el.style.width = "40px";
      el.style.height = "25px";
      el.style.top = `${Math.random() * 40 + 15}%`;
      
      // Programmatic SVG wing shapes
      const svgCode = type === 'bat' 
        ? `<svg viewBox="0 0 100 60" fill="%230b0b0d"><path d="M 0,30 C 20,20 30,0 50,30 C 70,0 80,20 100,30 C 80,45 60,35 50,55 C 40,35 20,45 0,30 Z" /></svg>`
        : `<svg viewBox="0 0 100 60" fill="%23ffffff"><path d="M 0,30 Q 30,10 50,30 Q 70,10 100,30 Q 60,40 50,55 Q 40,40 0,30 Z" /></svg>`;
        
      el.innerHTML = svgCode;
      parent.appendChild(el);
      
      // Animate horizontally from left to right using GSAP
      gsap.fromTo(el,
        { x: "-10vw", scale: Math.random() * 0.4 + 0.4, opacity: 0.8 },
        {
          x: "110vw",
          duration: Math.random() * 2.2 + 2.0,
          delay: Math.random() * 0.8,
          ease: "none",
          onComplete: () => el.remove()
        }
      );
      
      // Wing flapping animation
      gsap.to(el.querySelector("svg"), {
        scaleY: 0.1,
        duration: 0.12,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });
    }
  }
  
  // Click Bat Signal -> dim city lights
  function setupBatSignalEasterEgg() {
    const signal = document.querySelector(".bat-signal");
    if (!signal) return;
    
    signal.addEventListener("click", () => {
      document.body.classList.toggle("lights-dimmed");
      playClickSound();
    });
  }
  
  // HUD Overlays keyboard listeners
  const batcomputerLogLines = [
    "LOGGING IN: MAIN FRAME GOTHAM SECTOR 4...",
    "SECURE DECK ENVELOPE: ACTIVE...",
    "ANALYZING GCPD COGNITIVE CHANNELS...",
    "CRITICAL THREAT: ARKHAM OUTBREAK RESOLVED...",
    "COORDINATING LOGISTICS VECTOR: BATMOBILE DISPATCHED...",
    "WARNING: LOCAL WATER GRID ENVELOPE CORRUPTED...",
    "GRID STATUS: STABLE // SCANNING COMPLETE."
  ];

  const kryptonianLogLines = [
    "INITIALIZING HOUSE OF EL INTELLIGENCE CODES...",
    "SOLAR MATRIX ACCUMULATION: 100%...",
    "SCANNING ATMOSPHERE PRESSURE GRID...",
    "ARCHIVE LOADED: GENETIC COGNITIVE CODE STRANDS...",
    "METROPOLIS MATRIX: STATUS NOMINAL...",
    "KRYPTON DEEP-SPACE ARCHIVES SECURE...",
    "WARNING: RED SUN RADIATION VALUES: 0.0% // OPTIMAL."
  ];

  const speedforceLogLines = [
    "CONNECTING TO SPEED FORCE NETWORK ENVELOPE...",
    "CHRONO-MATRIX STABILIZATION: ACTIVE...",
    "COGNITIVE WAVELENGTH SCANNING: Mach 4.2...",
    "SPEED FORCE COGNITION SYSTEM: NOMINAL...",
    "TIME-DILATION INDEX: 1.0 (NORMAL)...",
    "WARNING: QUANTUM CHRONOLOGY SHEAR DETECTED IN Sector 5...",
    "MULTIVERSE GATEWAY DETECTED // VECTOR PATHWAYS STABLE."
  ];

  function setupHUDControls() {
    const batHud = document.getElementById("batcomputer-hud");
    const krypHud = document.getElementById("kryptonian-hud");
    const speedHud = document.getElementById("speedforce-hud");
    
    function openHUD(hudEl, logEl, lines) {
      if (!hudEl || !logEl) return;
      hudEl.classList.add("is-active");
      hudEl.setAttribute("aria-hidden", "false");
      logEl.innerHTML = "";
      playClickSound();
      
      // Typing effect for lines
      lines.forEach((line, index) => {
        const lineEl = document.createElement("div");
        lineEl.className = "terminal-line";
        if (line.includes("WARNING") || line.includes("CRITICAL")) {
          lineEl.classList.add("terminal-alert");
        }
        logEl.appendChild(lineEl);
        
        setTimeout(() => {
          let charIndex = 0;
          const interval = setInterval(() => {
            if (charIndex < line.length) {
              lineEl.textContent += line[charIndex];
              charIndex++;
            } else {
              clearInterval(interval);
            }
          }, 15);
        }, index * 600);
      });
    }
    
    function closeHUDs() {
      if (batHud) {
        batHud.classList.remove("is-active");
        batHud.setAttribute("aria-hidden", "true");
      }
      if (krypHud) {
        krypHud.classList.remove("is-active");
        krypHud.setAttribute("aria-hidden", "true");
      }
      if (speedHud) {
        speedHud.classList.remove("is-active");
        speedHud.setAttribute("aria-hidden", "true");
      }
    }
    
    // Keystroke listeners
    window.addEventListener("keydown", (e) => {
      const key = e.key.toLowerCase();
      // Only trigger if not typing in inputs
      if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
      
      if (key === 'b') {
        // Toggle Batcomputer mode
        if (batHud && batHud.classList.contains("is-active")) {
          closeHUDs();
        } else {
          closeHUDs();
          openHUD(batHud, document.getElementById("batcomputer-log"), batcomputerLogLines);
        }
      } else if (key === 's') {
        // Toggle Kryptonian mode
        if (krypHud && krypHud.classList.contains("is-active")) {
          closeHUDs();
        } else {
          closeHUDs();
          openHUD(krypHud, document.getElementById("kryptonian-log"), kryptonianLogLines);
        }
      } else if (key === 'f') {
        // Toggle Speed Force mode
        if (speedHud && speedHud.classList.contains("is-active")) {
          closeHUDs();
        } else {
          closeHUDs();
          openHUD(speedHud, document.getElementById("speedforce-log"), speedforceLogLines);
        }
      } else if (e.key === 'Escape') {
        closeHUDs();
      }
    });
    
    // Bind Close buttons
    const closeBatBtn = document.getElementById("close-batcomputer");
    const closeKrypBtn = document.getElementById("close-kryptonian");
    const closeSpeedBtn = document.getElementById("close-speedforce");
    if (closeBatBtn) closeBatBtn.addEventListener("click", closeHUDs);
    if (closeKrypBtn) closeKrypBtn.addEventListener("click", closeHUDs);
    if (closeSpeedBtn) closeSpeedBtn.addEventListener("click", closeHUDs);
  }

  // ----------------------------------------------------
  // 7. Interactive Suit Vault Spotlight Follow
  // ----------------------------------------------------
  function setupSuitVaultHover() {
    const cards = document.querySelectorAll(".v2-suit-card");
    cards.forEach(card => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const spotlight = card.querySelector(".suit-spotlight");
        if (spotlight) {
          spotlight.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255, 255, 255, 0.2), transparent 70%)`;
        }
      });
      
      card.addEventListener("pointerleave", () => {
        const spotlight = card.querySelector(".suit-spotlight");
        if (spotlight) {
          spotlight.style.background = ""; // Reset
        }
      });
    });
  }

  // ----------------------------------------------------
  // 8. Stagger entrance of timeline nodes on scroll
  // ----------------------------------------------------
  function setupTimelineScrollTrigger() {
    gsap.utils.toArray(".v2-timeline-node").forEach(node => {
      gsap.fromTo(node,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: node,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );
    });
  }

  // Nav Indicator slide animation
  function updateNavIndicator() {
    const active = window.state ? window.state.active : 'home';
    const indicator = document.querySelector(".nav__indicator");
    if (!indicator) return;
    
    // Normalize indicator settings
    indicator.style.right = "auto";
    indicator.style.left = "0px";
    
    let activeBtn = document.querySelector(`.nav__links button[data-go="${active}"]`);
    if (active === 'home') {
      activeBtn = document.querySelector(`.nav__links button[data-home]`);
    }
    
    if (activeBtn) {
      const rect = activeBtn.getBoundingClientRect();
      const nav = document.querySelector(".nav");
      const navRect = nav.getBoundingClientRect();
      const leftOffset = rect.left - navRect.left;
      
      gsap.to(indicator, {
        x: leftOffset,
        width: rect.width,
        opacity: 0.72,
        duration: 0.55,
        ease: "power2.out"
      });
    } else {
      gsap.to(indicator, { opacity: 0, duration: 0.3 });
    }
  }

  // Double-click Flash logo -> slow down timeline rate
  function setupFlashSymbolEasterEgg() {
    const flashTitle = document.querySelector(".hero-page--flash .page-hero h2");
    if (!flashTitle) return;
    
    flashTitle.addEventListener("dblclick", () => {
      playClickSound();
      gsap.to(gsap.globalTimeline || gsap, {
        timeScale: 0.1,
        duration: 0.8,
        ease: "power2.out",
        onComplete: () => {
          setTimeout(() => {
            gsap.to(gsap.globalTimeline || gsap, {
              timeScale: 1.0,
              duration: 0.3,
              ease: "power1.in"
            });
          }, 2500);
        }
      });
    });
  }

  // Click lightning bolt -> trigger random lighting spark
  function setupLightningBoltEasterEgg() {
    document.addEventListener("click", (e) => {
      if (e.target.closest(".hero-card--flash .hero-card__symbol") || e.target.closest(".flash-transition-logo") || e.target.closest(".pin--red")) {
        if (window.DC && window.DC.Lighting && typeof window.DC.Lighting.triggerFlashLightning === 'function') {
          playCrackSound();
          window.DC.Lighting.triggerFlashLightning();
        }
      }
    });
  }

  // Hover background -> cursor electric spark trail
  function setupFlashSparksCursor() {
    const flashPage = document.querySelector("#flash");
    if (!flashPage) return;
    
    flashPage.addEventListener("pointermove", (e) => {
      if (Math.random() > 0.12) return; // rate limit spark generation
      
      const spark = document.createElement("div");
      spark.className = "v2-flash-spark";
      
      const rect = flashPage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY + window.scrollY;
      
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      
      flashPage.appendChild(spark);
      
      gsap.to(spark, {
        x: (Math.random() - 0.5) * 40,
        y: (Math.random() - 0.5) * 40 - 20,
        scale: 0.1,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => spark.remove()
      });
    });
  }

  // ----------------------------------------------------
  // Bootstrap V2 Features
  // ----------------------------------------------------
  function initV2() {
    setupAudioController();
    setupInteractiveMaps();
    setupStatsObserver();
    animateCompareBars();
    setupModals();
    setupMoonEasterEgg();
    setupSupermanSymbolEasterEgg();
    setupBatSignalEasterEgg();
    setupHUDControls();
    setupSuitVaultHover();
    setupTimelineScrollTrigger();
    setupFlashSymbolEasterEgg();
    setupLightningBoltEasterEgg();
    setupFlashSparksCursor();

    // Hook setActive to slide navigation indicator
    if (window.setActive) {
      const originalSetActive = window.setActive;
      window.setActive = function(screenName) {
        originalSetActive(screenName);
        updateNavIndicator();
      };
    }
    
    // Initial indicator alignment
    setTimeout(updateNavIndicator, 2000);
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener("DOMContentLoaded", initV2);
  } else {
    initV2();
  }
})();
