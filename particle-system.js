window.DC = window.DC || {};

(function() {
  let starfield, rainParticles, energyParticles, speedForceParticles, fogPlanes = [];
  let shockwaveMesh;
  let condensationFactor = 1.0; // Controls energy orbit collapse
  
  function init() {
    const scene = window.DC.SceneManager.getScene();
    if (!scene) return;
    
    // Set depth-fog rendering
    scene.fog = new THREE.FogExp2(0x000000, 0.04);
    
    // Generate soft point texture
    const glowTexture = createSoftCircleTexture();
    
    // 1. Cosmic Starfield (Deep Space)
    const starCount = 1200;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starDrift = [];
    
    for (let i = 0; i < starCount; i++) {
      // Box coordinate distribution around center
      starPositions[i * 3] = (Math.random() - 0.5) * 45;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      // Spread stars deep back and some closer to camera for parallax depth
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 35 - 5;
      
      starDrift.push({
        x: (Math.random() - 0.5) * 0.04,
        y: (Math.random() - 0.5) * 0.04,
        z: Math.random() * 0.08 + 0.04 // Camera drifts forward, stars drift backward
      });
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    
    const starMaterial = new THREE.PointsMaterial({
      size: 0.06,
      map: glowTexture,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    starfield = new THREE.Points(starGeometry, starMaterial);
    starfield.userData = { drift: starDrift };
    scene.add(starfield);
    
    // 2. Gotham Bats (Batman Page)
    const batCount = 380;
    const batGeometry = new THREE.BufferGeometry();
    const batPositions = new Float32Array(batCount * 3);
    const batData = [];
    
    for (let i = 0; i < batCount; i++) {
      const x = (Math.random() - 0.5) * 28;
      const y = (Math.random() - 0.5) * 12 + 1.5;
      const z = -6.0 - Math.random() * 8;
      
      batPositions[i * 3] = x;
      batPositions[i * 3 + 1] = y;
      batPositions[i * 3 + 2] = z;
      
      batData.push({
        baseY: y,
        speedX: Math.random() * 3.4 + 3.0,
        phase: Math.random() * 20.0,
        flappingSpeed: Math.random() * 12.0 + 10.0
      });
    }
    batGeometry.setAttribute('position', new THREE.BufferAttribute(batPositions, 3));
    
    const batMaterial = new THREE.PointsMaterial({
      size: 0.16,
      color: 0x050506, // Dark grey bat color
      map: glowTexture,
      transparent: true,
      opacity: 0.88,
      depthWrite: false
    });
    
    rainParticles = new THREE.Points(batGeometry, batMaterial);
    rainParticles.userData = { batData };
    scene.add(rainParticles);
    rainParticles.visible = false;
    
    // 3. Orbiting Energy Particles (Intro Condensation)
    const energyCount = 380;
    const energyGeometry = new THREE.BufferGeometry();
    const energyPositions = new Float32Array(energyCount * 3);
    const energyData = [];
    
    for (let i = 0; i < energyCount; i++) {
      const radius = Math.random() * 1.5 + 0.4;
      const angle = Math.random() * Math.PI * 2;
      const z = -2.2 + (Math.random() - 0.5) * 0.4; // near logo z-index
      
      energyPositions[i * 3] = Math.cos(angle) * radius;
      energyPositions[i * 3 + 1] = Math.sin(angle) * radius;
      energyPositions[i * 3 + 2] = z;
      
      energyData.push({
        baseRadius: radius,
        angle,
        speed: (Math.random() * 2.2 + 1.2) * (Math.random() < 0.5 ? 1 : -1),
        zOffset: z,
        yPhase: Math.random() * 10
      });
    }
    energyGeometry.setAttribute('position', new THREE.BufferAttribute(energyPositions, 3));
    
    const energyMaterial = new THREE.PointsMaterial({
      size: 0.08,
      color: 0x88cfff, // Bright electric blue energy
      transparent: true,
      opacity: 0,
      map: glowTexture,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    energyParticles = new THREE.Points(energyGeometry, energyMaterial);
    energyParticles.userData = { data: energyData };
    scene.add(energyParticles);
    
    // 4. Volumetric Nebula Fog Planes
    createNebulaPlanes();
    
    // 5. Landing Shockwave Ring (Superman Landing)
    const ringGeo = new THREE.RingGeometry(0.01, 0.06, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x90c3f7,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    shockwaveMesh = new THREE.Mesh(ringGeo, ringMat);
    shockwaveMesh.rotation.x = Math.PI / 2;
    shockwaveMesh.position.set(0, -2, -2);
    scene.add(shockwaveMesh);

    // 6. Speed Force Energy Particles (Flash Page)
    const flashCount = 600;
    const flashGeometry = new THREE.BufferGeometry();
    const flashPositions = new Float32Array(flashCount * 3);
    const flashColors = new Float32Array(flashCount * 3);
    const flashData = [];
    
    const colorGold = new THREE.Color(0xf3b01c);
    const colorBlue = new THREE.Color(0x0ea5e9);
    
    for (let i = 0; i < flashCount; i++) {
      // Cylindrical or box distribution along depth z
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 15;
      const z = -4.0 - Math.random() * 12;
      
      flashPositions[i * 3] = x;
      flashPositions[i * 3 + 1] = y;
      flashPositions[i * 3 + 2] = z;
      
      // Alternate color between golden lightning and blue energy
      const color = (Math.random() < 0.72) ? colorGold : colorBlue;
      flashColors[i * 3] = color.r;
      flashColors[i * 3 + 1] = color.g;
      flashColors[i * 3 + 2] = color.b;
      
      flashData.push({
        baseX: x,
        baseY: y,
        speedZ: Math.random() * 8.0 + 6.0, // fast movement towards camera
        freq: Math.random() * 10,
        amp: Math.random() * 0.4 + 0.1
      });
    }
    flashGeometry.setAttribute('position', new THREE.BufferAttribute(flashPositions, 3));
    flashGeometry.setAttribute('color', new THREE.BufferAttribute(flashColors, 3));
    
    const flashMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      map: glowTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    
    speedForceParticles = new THREE.Points(flashGeometry, flashMaterial);
    speedForceParticles.userData = { flashData };
    scene.add(speedForceParticles);
  }
  
  // Helper to generate soft radial alpha gradient
  function createSoftCircleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
    grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.25)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }
  
  // Helper to generate rain texture
  function createRainTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    
    const grad = ctx.createLinearGradient(8, 0, 8, 64);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.45)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.88)');
    
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 16, 64);
    
    const texture = new THREE.CanvasTexture(canvas);
    return texture;
  }
  
  // Create drifting nebula clouds (using custom colored alpha maps)
  function createNebulaPlanes() {
    const scene = window.DC.SceneManager.getScene();
    const fogTexture = createSoftCircleTexture();
    
    // Create multiple tinted cloud textures
    const colors = [
      0x1b449e, // Space blue
      0x4a189c, // Deep cosmic purple
      0x1b449e,
      0x4a189c
    ];
    
    const geo = new THREE.PlaneGeometry(12, 12);
    for (let i = 0; i < 5; i++) {
      const material = new THREE.MeshBasicMaterial({
        map: fogTexture,
        color: colors[i % colors.length],
        transparent: true,
        opacity: 0, // start transparent, fade in
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
      
      const mesh = new THREE.Mesh(geo, material);
      mesh.position.set(
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 6,
        -4 - Math.random() * 4
      );
      mesh.rotation.z = Math.random() * Math.PI * 2;
      mesh.userData = {
        rotationSpeed: (Math.random() - 0.5) * 0.04,
        driftSpeedX: (Math.random() - 0.5) * 0.08,
        baseY: mesh.position.y,
        offset: Math.random() * 50
      };
      
      scene.add(mesh);
      fogPlanes.push(mesh);
    }
  }
  
  function update(dt, state) {
    // Dynamic Fog Settings based on state
    const scene = window.DC.SceneManager.getScene();
    if (scene && scene.fog) {
      if (state === 'batman') {
        scene.fog.color.setHex(0x010204);
        scene.fog.density = THREE.MathUtils.lerp(scene.fog.density, 0.09, 0.02);
      } else if (state === 'superman') {
        scene.fog.color.setHex(0x040e24);
        scene.fog.density = THREE.MathUtils.lerp(scene.fog.density, 0.065, 0.02);
      } else if (state === 'home') {
        scene.fog.color.setHex(0x020202);
        scene.fog.density = THREE.MathUtils.lerp(scene.fog.density, 0.045, 0.02);
      } else { // intro (space) starts black
        scene.fog.color.setHex(0x000000);
        scene.fog.density = THREE.MathUtils.lerp(scene.fog.density, 0.035, 0.02);
      }
    }
    
    // 1. Update Starfield
    if (starfield) {
      const positions = starfield.geometry.attributes.position.array;
      const drift = starfield.userData.drift;
      
      for (let i = 0; i < drift.length; i++) {
        // Slowly drift stars
        positions[i * 3] += drift[i].x * dt;
        positions[i * 3 + 1] += drift[i].y * dt;
        positions[i * 3 + 2] += drift[i].z * dt;
        
        // If star drifts past camera, recycle to back
        if (positions[i * 3 + 2] > 18) {
          positions[i * 3 + 2] = -22;
          positions[i * 3] = (Math.random() - 0.5) * 45;
          positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
        }
      }
      starfield.geometry.attributes.position.needsUpdate = true;
    }
    
    // 2. Update Orbiting Energy Particles (Intro)
    if (energyParticles && energyParticles.visible) {
      const positions = energyParticles.geometry.attributes.position.array;
      const data = energyParticles.userData.data;
      
      for (let i = 0; i < data.length; i++) {
        const pt = data[i];
        
        // Increment angle
        pt.angle += pt.speed * dt;
        
        // Radius contracts as condensationFactor decreases
        const r = pt.baseRadius * condensationFactor;
        
        positions[i * 3] = Math.cos(pt.angle) * r;
        positions[i * 3 + 1] = Math.sin(pt.angle) * r;
        positions[i * 3 + 2] = pt.zOffset + Math.sin(Date.now() * 0.002 + pt.yPhase) * 0.08;
      }
      energyParticles.geometry.attributes.position.needsUpdate = true;
    }
    
    // 3. Update Bats (Batman) - Fly left to right with flapping flapping motion
    if (rainParticles) {
      rainParticles.visible = (state === 'batman');
      if (rainParticles.visible) {
        const positions = rainParticles.geometry.attributes.position.array;
        const bats = rainParticles.userData.batData;
        const timeVal = Date.now() * 0.001;
        
        for (let i = 0; i < bats.length; i++) {
          const pt = bats[i];
          
          // Fly left to right
          positions[i * 3] += pt.speedX * dt;
          
          // Sinusoidal flapping wave
          positions[i * 3 + 1] = pt.baseY + Math.sin(timeVal * pt.flappingSpeed + pt.phase) * 0.12;
          
          // Loop around screen edges
          if (positions[i * 3] > 14) {
            positions[i * 3] = -14;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 12 + 1.5;
            pt.baseY = positions[i * 3 + 1];
          }
        }
        rainParticles.geometry.attributes.position.needsUpdate = true;
      }
    }
    
    // 4. Update Nebula Clouds
    for (let i = 0; i < fogPlanes.length; i++) {
      const plane = fogPlanes[i];
      plane.rotation.z += plane.userData.rotationSpeed * dt;
      plane.position.x += plane.userData.driftSpeedX * dt;
      plane.position.y = plane.userData.baseY + Math.sin(Date.now() * 0.0003 + plane.userData.offset) * 0.15;
      
      if (plane.position.x > 15) {
        plane.position.x = -15;
      } else if (plane.position.x < -15) {
        plane.position.x = 15;
      }
      
      // Control opacity states
      let targetOpacity = 0.08; // default home/intro
      if (state === 'batman') {
        targetOpacity = 0.04;
      } else if (state === 'superman') {
        targetOpacity = 0.18; // brighter in Metropolis
      } else if (state === 'flash' || state === 'flash-transition') {
        targetOpacity = 0.22; // vibrant in Speed Force
      }
      plane.material.opacity = THREE.MathUtils.lerp(plane.material.opacity, targetOpacity, 0.02);
    }

    // 5. Update Speed Force Particles (Flash)
    if (speedForceParticles) {
      const showSpeedForce = (state === 'flash' || state === 'flash-transition');
      if (showSpeedForce) {
        speedForceParticles.visible = true;
        
        // Fast fade-in
        const targetOpacity = (state === 'flash-transition') ? 0.95 : 0.85;
        speedForceParticles.material.opacity = THREE.MathUtils.lerp(speedForceParticles.material.opacity, targetOpacity, 0.08);
        
        const positions = speedForceParticles.geometry.attributes.position.array;
        const data = speedForceParticles.userData.flashData;
        const timeVal = Date.now() * 0.003;
        
        // Warp multiplier: particles move way faster during the transition tunnel
        const speedMultiplier = (state === 'flash-transition') ? 4.5 : 1.0;
        
        for (let i = 0; i < data.length; i++) {
          const pt = data[i];
          
          // Move towards camera
          positions[i * 3 + 2] += pt.speedZ * speedMultiplier * dt;
          
          // Slight sine-wave oscillation on X/Y to simulate lightning arcs/energy waves
          positions[i * 3] = pt.baseX + Math.sin(timeVal + pt.freq) * pt.amp;
          positions[i * 3 + 1] = pt.baseY + Math.cos(timeVal + pt.freq) * pt.amp;
          
          // Recycle if they pass the camera (z > 5)
          if (positions[i * 3 + 2] > 5) {
            positions[i * 3 + 2] = -15;
            positions[i * 3] = (Math.random() - 0.5) * 20;
            positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
            pt.baseX = positions[i * 3];
            pt.baseY = positions[i * 3 + 1];
          }
        }
        speedForceParticles.geometry.attributes.position.needsUpdate = true;
      } else {
        speedForceParticles.material.opacity = THREE.MathUtils.lerp(speedForceParticles.material.opacity, 0, 0.1);
        if (speedForceParticles.material.opacity < 0.01) {
          speedForceParticles.visible = false;
        }
      }
    }
  }
  
  // Trigger energy orbits during logo assembly
  function setEnergyActive(show) {
    if (!energyParticles) return;
    if (show) {
      energyParticles.visible = true;
      energyParticles.material.opacity = 0;
      condensationFactor = 1.0;
      
      // Fade in energy particles
      gsap.to(energyParticles.material, { opacity: 0.9, duration: 1.0 });
      
      // Condense radius over time safely using local object temp
      const temp = { value: 1.0 };
      gsap.to(temp, {
        value: 0.01,
        duration: 2.2,
        ease: "power2.inOut",
        onUpdate: () => {
          condensationFactor = temp.value;
          window.DC.ParticleSystem.condensation = condensationFactor;
        }
      });
      
      // Fade out energy particles as they collapse into emblem
      gsap.to(energyParticles.material, { opacity: 0, duration: 0.6, delay: 1.9, onComplete: () => {
        energyParticles.visible = false;
      }});
    } else {
      energyParticles.visible = false;
    }
  }
  
  // Trigger Superman landing shockwave
  function triggerShockwave(x, y, z) {
    if (!shockwaveMesh) return;
    shockwaveMesh.position.set(x, y, z);
    shockwaveMesh.scale.set(0.1, 0.1, 0.1);
    shockwaveMesh.material.opacity = 0.98;
    
    const timeline = gsap.timeline();
    timeline.to(shockwaveMesh.scale, {
      x: 70,
      y: 70,
      z: 1,
      duration: 1.5,
      ease: "power2.out"
    });
    timeline.to(shockwaveMesh.material, {
      opacity: 0,
      duration: 1.1,
      ease: "power1.in"
    }, 0.15);
  }
  
  // Fade in nebula clouds in space scene
  function triggerNebulaeIntro() {
    fogPlanes.forEach(plane => {
      plane.material.opacity = 0;
      gsap.to(plane.material, { opacity: 0.14, duration: 2.5, ease: "power1.out", delay: 1.0 });
    });
  }
  
  window.DC.ParticleSystem = {
    init,
    update,
    setEnergyActive,
    triggerShockwave,
    triggerNebulaeIntro,
    condensation: 1.0
  };
})();
