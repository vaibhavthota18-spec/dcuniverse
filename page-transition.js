window.DC = window.DC || {};

(function() {
  let isTransitioning = false;
  
  // Cinematic Deep-Space Logo Assembly Timeline (6-8s + homepage reveal)
  function playIntro(onComplete) {
    if (isTransitioning) return;
    isTransitioning = true;
    
    const scene = window.DC.SceneManager.getScene();
    const camera = window.DC.SceneManager.getCamera();
    const introEl = document.querySelector("#intro");
    
    if (!scene || !camera) {
      if (onComplete) onComplete();
      isTransitioning = false;
      return;
    }
    
    // Disable scrolling during cinematic sequence
    if (window.DC.AnimationEngine) {
      window.DC.AnimationEngine.stopScroll();
    }
    
    // Initialize WebGL logo & shards
    if (window.DC.HeroAnimations && typeof window.DC.HeroAnimations.initIntroMeshes === 'function') {
      window.DC.HeroAnimations.initIntroMeshes();
    }
    
    const introMeshes = window.DC.HeroAnimations.getIntroMeshes() || {};
    const { logo, fragments, shardsList } = introMeshes;
    
    // Reset camera starting position in deep space
    camera.position.set(0, 0.2, 7.0);
    camera.rotation.set(0, 0, 0);
    camera.lookAt(0, 0.2, -2.2);
    
    // Set active WebGL state
    window.DC.SceneManager.switchState('intro');
    
    // Ensure intro screen starts black
    if (introEl) {
      introEl.style.opacity = 1;
      introEl.style.background = "#000000";
      introEl.style.display = "block";
    }
    
    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioning = false;
        if (onComplete) onComplete();
        
        // Cleanup intro fragments to free up GPU draw calls
        if (fragments && fragments.parent) {
          scene.remove(fragments);
        }
        if (window.DC.AnimationEngine) {
          window.DC.AnimationEngine.startScroll();
        }
      }
    });
    
    // --- 0.0s - 0.5s: Absolute Silence & Black Screen ---
    // At 0.5s, fade out black HTML cover to reveal WebGL space scene
    if (introEl) {
      tl.to(introEl, { opacity: 0, duration: 1.0, ease: "power1.inOut" }, 0.5);
    }
    
    // Camera slowly drifts forward in space
    tl.to(camera.position, { z: 4.2, duration: 6.3, ease: "slow" }, 0.5);
    
    // --- 1.5s: Particles and Nebula clouds fade in ---
    tl.add(() => {
      if (window.DC.ParticleSystem && typeof window.DC.ParticleSystem.triggerNebulaeIntro === 'function') {
        window.DC.ParticleSystem.triggerNebulaeIntro();
      }
    }, 1.5);
    
    // --- 3.0s: Energy gathers (particle orbits contract & shards attract) ---
    tl.add(() => {
      if (window.DC.ParticleSystem && typeof window.DC.ParticleSystem.setEnergyActive === 'function') {
        window.DC.ParticleSystem.setEnergyActive(true);
      }
    }, 3.0);
    
    // Attraction of metal fragments
    if (shardsList && shardsList.length > 0) {
      shardsList.forEach(mesh => {
        tl.to(mesh.material, { opacity: 0.9, duration: 0.5 }, 3.0);
        tl.to(mesh.position, {
          x: mesh.userData.targetX,
          y: mesh.userData.targetY,
          z: mesh.userData.targetZ,
          duration: 2.0,
          ease: "power2.inOut"
        }, 3.3);
        
        tl.to(mesh.scale, {
          x: 0,
          y: 0,
          z: 0,
          duration: 2.0,
          ease: "power2.inOut"
        }, 3.3);
      });
    }
    
    // --- 5.0s: DC Logo Forms & Glow sweeps ---
    if (logo) {
      const children = logo.children;
      // Scale emblem group up to full size
      tl.to(logo.scale, { x: 1.0, y: 1.0, z: 1.0, duration: 1.5, ease: "power2.out" }, 4.8);
      children.forEach(mesh => {
        tl.to(mesh.material, { opacity: 0.98, duration: 1.2, ease: "power2.out" }, 4.8);
      });
      
      // Sweep gold highlight light
      tl.add(() => {
        if (window.DC.Lighting && typeof window.DC.Lighting.sweepLogoLight === 'function') {
          window.DC.Lighting.sweepLogoLight();
        }
      }, 5.2);
    }
    
    // Camera shake on consolidation impact
    tl.add(() => {
      if (window.DC.HeroAnimations && typeof window.DC.HeroAnimations.triggerCameraShake === 'function') {
        window.DC.HeroAnimations.triggerCameraShake(0.7, 0.04);
      }
    }, 5.0);
    
    // --- 6.5s: Logo completed reveal, slowly rotates once ---
    if (logo) {
      tl.to(logo.rotation, { y: Math.PI * 2, duration: 1.5, ease: "power1.inOut" }, 6.2);
    }
    
    // --- 6.8s: Camera moves through the center of the logo ---
    tl.to(camera.position, { z: -2.35, duration: 1.0, ease: "power3.in" }, 6.6);
    
    // --- 7.0s: Screen briefly goes black & WHOOSH sound effect callback ---
    tl.add(() => {
      if (window.DC && typeof window.DC.onWhoosh === 'function') {
        window.DC.onWhoosh();
      }
    }, 6.9);
    
    if (introEl) {
      // Shutter closes: black cover fades in quickly
      tl.to(introEl, { opacity: 1, duration: 0.35, ease: "power1.out" }, 6.8);
    }
    
    // --- 7.5s: DC Logo slowly dissolves ---
    if (logo) {
      const children = logo.children;
      children.forEach(mesh => {
        tl.to(mesh.material, { opacity: 0, duration: 0.3 }, 7.3);
      });
    }
    
    // --- 9.0s: Homepage begins revealing (after 2 seconds of black screen) ---
    if (introEl) {
      // Shutter opens: black cover fades out, exposing homepage grid
      tl.to(introEl, {
        opacity: 0,
        duration: 1.2,
        ease: "power2.inOut",
        onComplete: () => {
          introEl.classList.add("is-done");
          document.body.classList.add("ready");
        }
      }, 9.0);
    }
  }
  
  // Batman Transition
  function transitionToBatman(onComplete) {
    if (isTransitioning) return;
    isTransitioning = true;
    
    if (window.DC.AnimationEngine) {
      window.DC.AnimationEngine.stopScroll();
    }
    
    const transitionLayer = document.querySelector("#batman-transition");
    window.DC.SceneManager.switchState('batman');
    const camera = window.DC.SceneManager.getCamera();
    if (camera) {
      camera.position.set(0, 0, 5);
      camera.lookAt(0, 0, 0);
    }
    
    if (transitionLayer) {
      transitionLayer.classList.add("is-playing");
    }
    
    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioning = false;
        if (onComplete) onComplete();
        if (transitionLayer) {
          transitionLayer.classList.remove("is-playing");
        }
        if (window.DC.AnimationEngine) {
          window.DC.AnimationEngine.startScroll();
        }
      }
    });
    
    const signal = transitionLayer ? transitionLayer.querySelector(".bat-signal") : null;
    const walker = transitionLayer ? transitionLayer.querySelector(".walker") : null;
    
    // Fade in black overlay
    tl.to(transitionLayer, { opacity: 1, duration: 0.5 });
    
    // Animate Bat signal scale up
    if (signal) {
      tl.fromTo(signal, 
        { opacity: 0, scale: 0.35 },
        { opacity: 0.82, scale: 1.0, duration: 1.6, ease: "power2.out" },
        0.3
      );
    }
    
    // Animate Batman walker silhouette horizontally from left to right
    if (walker) {
      tl.fromTo(walker,
        { opacity: 0, x: "-120vw", y: "0%", scale: 0.82 },
        { opacity: 1, x: "120vw", y: "0%", scale: 1.0, duration: 2.6, ease: "power2.inOut" },
        0.3
      );
    }
    
    if (camera) {
      tl.to(camera.position, { x: -0.3, y: 0.6, z: 3.8, duration: 2.8, ease: "power2.inOut" }, 0.3);
    }
    
    tl.add(() => {
      if (window.DC.Lighting && typeof window.DC.Lighting.triggerLightning === 'function') {
        window.DC.Lighting.triggerLightning();
      }
    }, 0.8);
    
    tl.to(transitionLayer, { opacity: 0, duration: 0.8, ease: "power2.inOut" }, 2.4);
  }
  
  // Superman Transition
  function transitionToSuperman(onComplete) {
    if (isTransitioning) return;
    isTransitioning = true;
    
    if (window.DC.AnimationEngine) {
      window.DC.AnimationEngine.stopScroll();
    }
    
    const transitionLayer = document.querySelector("#superman-transition");
    window.DC.SceneManager.switchState('superman');
    const camera = window.DC.SceneManager.getCamera();
    if (camera) {
      camera.position.set(0, 0, 5);
      camera.lookAt(0, 0, 0);
    }
    
    if (transitionLayer) {
      transitionLayer.classList.add("is-playing");
    }
    
    const tl = gsap.timeline({
      onComplete: () => {
        isTransitioning = false;
        if (onComplete) onComplete();
        if (transitionLayer) {
          transitionLayer.classList.remove("is-playing");
        }
        if (window.DC.AnimationEngine) {
          window.DC.AnimationEngine.startScroll();
        }
      }
    });
    
    const sun = transitionLayer ? transitionLayer.querySelector(".sunburst") : null;
    const cape = transitionLayer ? transitionLayer.querySelector(".flying-cape") : null;
    const shock = transitionLayer ? transitionLayer.querySelector(".landing-shock") : null;
    
    tl.to(transitionLayer, { opacity: 1, duration: 0.5 });
    
    if (sun) {
      tl.fromTo(sun,
        { opacity: 0, scale: 0.25 },
        { opacity: 1, scale: 1.2, duration: 1.4, ease: "power2.out" },
        0.3
      );
    }
    
    // Restore fast flying cape moving horizontally from left to right
    if (cape) {
      tl.fromTo(cape,
        { x: "-120vw", rotation: -12 },
        { x: "120vw", rotation: 8, duration: 1.7, ease: "power2.inOut" },
        0.4
      );
    }
    
    tl.add(() => {
      if (window.DC.Lighting && typeof window.DC.Lighting.triggerSunburst === 'function') {
        window.DC.Lighting.triggerSunburst(true);
      }
    }, 0.3);
    
    if (camera) {
      tl.to(camera.position, { y: 1.2, z: 4.2, duration: 2.5, ease: "power2.inOut" }, 0.4);
    }
    
    if (shock) {
      tl.fromTo(shock,
        { opacity: 0.85, scale: 0.4 },
        { opacity: 0, scale: 9.0, duration: 0.9, ease: "power1.out" },
        1.5
      );
    }
    
    tl.add(() => {
      if (window.DC.HeroAnimations && typeof window.DC.HeroAnimations.triggerCameraShake === 'function') {
        window.DC.HeroAnimations.triggerCameraShake(1.2, 0.16);
      }
      if (window.DC.ParticleSystem && typeof window.DC.ParticleSystem.triggerShockwave === 'function') {
        window.DC.ParticleSystem.triggerShockwave(0, -2, -3);
      }
    }, 1.5);
    
    tl.to(transitionLayer, { opacity: 0, duration: 0.8, ease: "power2.inOut" }, 2.2);
  }

  function transitionToFlash(onComplete) {
    if (isTransitioning) return;
    isTransitioning = true;
    
    // Phase 1 (0.0s - 0.6s): CARD GLOW
    if (window.DC.AnimationEngine) {
      window.DC.AnimationEngine.stopScroll();
    }
    
    document.body.classList.add('speed-force-active');
    
    const cardEl = document.querySelector('.hero-card--flash') || document.querySelector('.hero-card[data-hero="flash"]');
    if (cardEl) {
      cardEl.classList.add('is-charging');
    }
    
    const transitionLayer = document.querySelector("#flash-transition");
    if (transitionLayer) {
      transitionLayer.classList.add("is-playing");
      transitionLayer.style.opacity = 1;
    }
    window.DC.SceneManager.switchState('flash-transition');
    
    // Phase 2 (0.6s - 1.8s): LIGHTNING CHARGE
    let lightningInterval;
    setTimeout(() => {
      lightningInterval = setInterval(() => {
        if (window.DC.Lighting && typeof window.DC.Lighting.triggerFlashLightning === 'function') {
          window.DC.Lighting.triggerFlashLightning();
        }
      }, 200);
      
      if (cardEl) {
        gsap.to(cardEl, { x: () => (Math.random() - 0.5) * 4, y: () => (Math.random() - 0.5) * 4, repeat: 24, yoyo: true, duration: 0.05 });
      }
      
      if (window.DC.AudioEngine && typeof window.DC.AudioEngine.playHumSound === 'function') {
        window.DC.AudioEngine.playHumSound();
      }
    }, 600);
    
    // Phase 3 (1.8s - 2.8s): TIME FREEZE
    setTimeout(() => {
      clearInterval(lightningInterval);
      document.body.classList.add('speed-force-freeze');
      window.DC.SceneManager.switchState('flash-transition-slow');
      
      if (window.DC.HeroAnimations && typeof window.DC.HeroAnimations.triggerCameraShake === 'function') {
        window.DC.HeroAnimations.triggerCameraShake(1.0, 0.05);
      }
    }, 1800);
    
    // Phase 4 (2.8s - 3.4s): SPEED FORCE IGNITION
    let rapidLightningInterval;
    setTimeout(() => {
      document.body.classList.remove('speed-force-freeze');
      
      if (cardEl) {
        gsap.to(cardEl, { scale: 15, opacity: 0, duration: 0.5 });
      }
      
      if (window.DC.AudioEngine) {
        if (typeof window.DC.AudioEngine.playCrackSound === 'function') window.DC.AudioEngine.playCrackSound();
        if (typeof window.DC.AudioEngine.playStrikeSound === 'function') window.DC.AudioEngine.playStrikeSound();
      }
      
      window.DC.SceneManager.switchState('flash-transition');
      
      rapidLightningInterval = setInterval(() => {
        if (window.DC.Lighting && typeof window.DC.Lighting.triggerFlashLightning === 'function') {
          window.DC.Lighting.triggerFlashLightning();
        }
      }, 100);
    }, 2800);
    
    // Phase 5 (3.4s - 6.4s): ENTER SPEED FORCE TUNNEL
    setTimeout(() => {
      clearInterval(rapidLightningInterval);
      
      if (window.DC.SpeedForce) {
        if (typeof window.DC.SpeedForce.init === 'function') {
          window.DC.SpeedForce.init();
        }
        if (typeof window.DC.SpeedForce.startTunnel === 'function') {
          window.DC.SpeedForce.startTunnel();
        }
      }
      
      const canvas = document.getElementById('speed-force-canvas');
      if (canvas) {
        canvas.classList.add('active');
      }
      
      // Spawn ripple overlays
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          const ripple = document.createElement('div');
          ripple.className = 'sf-ripple';
          document.body.appendChild(ripple);
          
          gsap.fromTo(ripple, 
            { scale: 0, opacity: 0.8 }, 
            { scale: 10, opacity: 0, duration: 1, ease: 'power2.out', onComplete: () => ripple.remove() }
          );
        }, i * 300);
      }
    }, 3400);
    
    // Phase 6 (5.4s - 6.4s): TIME FRAGMENTS
    setTimeout(() => {
      const symbols = ['⚡', '◷', '☰', '▣', '⬡', '⏱'];
      for (let i = 0; i < 8; i++) {
        const fragment = document.createElement('div');
        fragment.className = 'sf-fragment';
        fragment.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        fragment.style.position = 'fixed';
        fragment.style.left = Math.random() * 100 + 'vw';
        fragment.style.top = Math.random() * 100 + 'vh';
        fragment.style.color = '#fff';
        fragment.style.fontSize = (Math.random() * 3 + 2) + 'rem';
        fragment.style.zIndex = '9999';
        fragment.style.pointerEvents = 'none';
        document.body.appendChild(fragment);
        
        gsap.fromTo(fragment, 
          { scale: 0, opacity: 0 }, 
          { scale: 1, opacity: 0.6, duration: 0.2, ease: 'back.out(1.5)', onComplete: () => {
              gsap.to(fragment, { opacity: 0, duration: 0.3, delay: 0.1 + Math.random() * 0.2, onComplete: () => fragment.remove() });
          }}
        );
      }
    }, 5400);
    
    // Phase 7 (6.4s - 7.4s): SPEED BREAK
    setTimeout(() => {
      const speedWall = document.createElement('div');
      speedWall.className = 'sf-speed-wall';
      document.body.appendChild(speedWall);
      gsap.to(speedWall, { opacity: 1, duration: 0.5 });
      
      if (window.DC.AudioEngine && typeof window.DC.AudioEngine.playStrikeSound === 'function') {
        window.DC.AudioEngine.playStrikeSound();
      }
      
      const whiteout = document.createElement('div');
      whiteout.className = 'sf-whiteout';
      whiteout.style.position = 'fixed';
      whiteout.style.top = '0';
      whiteout.style.left = '0';
      whiteout.style.width = '100vw';
      whiteout.style.height = '100vh';
      whiteout.style.backgroundColor = '#fff';
      whiteout.style.zIndex = '10000';
      whiteout.style.opacity = '0';
      whiteout.style.pointerEvents = 'none';
      document.body.appendChild(whiteout);
      
      gsap.to(whiteout, { opacity: 1, duration: 0.8, delay: 0.2 });
    }, 6400);
    
    // Phase 8 (7.4s - 8.5s): FLASH REVEAL
    setTimeout(() => {
      if (window.DC.SpeedForce && typeof window.DC.SpeedForce.stopTunnel === 'function') {
        window.DC.SpeedForce.stopTunnel();
      }
      
      const emblemForm = document.createElement('div');
      emblemForm.className = 'sf-emblem-form drawing';
      emblemForm.innerHTML = `<svg viewBox="0 0 100 100" style="width:100px; height:100px; position:absolute; top:50%; left:50%; transform:translate(-50%, -50%);"><polygon points="50,0 20,50 45,50 30,100 80,40 55,40 70,0" fill="#ffcc00"/></svg>`;
      document.body.appendChild(emblemForm);
      
      const whiteout = document.querySelector('.sf-whiteout');
      if (whiteout) {
        gsap.to(whiteout, { opacity: 0, duration: 1.0, onComplete: () => {
          document.body.classList.remove('speed-force-active');
          
          document.querySelectorAll('.sf-ripple, .sf-fragment, .sf-speed-wall, .sf-whiteout, .sf-emblem-form').forEach(el => el.remove());
          
          if (cardEl) {
            cardEl.classList.remove('is-charging');
            gsap.set(cardEl, { clearProps: 'all' });
          }
          
          if (transitionLayer) {
            transitionLayer.classList.remove("is-playing");
            transitionLayer.style.opacity = 0;
          }
          
          const canvas = document.getElementById('speed-force-canvas');
          if (canvas) canvas.classList.remove('active');
          
          window.DC.SceneManager.switchState('flash');
          
          if (window.DC.AnimationEngine) {
            window.DC.AnimationEngine.startScroll();
          }
          
          isTransitioning = false;
          if (onComplete) onComplete();
        }});
      }
    }, 7400);
  }
  
  window.DC.PageTransition = {
    playIntro,
    transitionToBatman,
    transitionToSuperman,
    transitionToFlash,
    isTransitioning: () => isTransitioning
  };
})();
