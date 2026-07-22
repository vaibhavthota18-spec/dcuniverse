window.DC = window.DC || {};

(function() {
  let renderer, scene, camera, animationId;
  let canvas;
  let tunnelMeshes = [];
  let particles, particlePositions, particleSpeeds;
  let lightningLines = [];
  let timeFragments = [];
  let isRunning = false;
  let startTime = 0;
  let phase = 'tunnel'; // 'tunnel' | 'speedbreak' | 'done'
  
  let onSpeedBreakCallback = null;
  let onCompleteCallback = null;
  
  const COLORS = {
    gold: 0xf3b01c,
    blue: 0x0ea5e9
  };

  function init() {
    canvas = document.createElement('canvas');
    canvas.id = 'speed-force-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.zIndex = '9999';
    canvas.style.pointerEvents = 'none';
    canvas.style.opacity = '0';
    canvas.style.transition = 'opacity 0.5s ease-out';
    document.body.appendChild(canvas);

    // Initialize renderer
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 2.5;
    
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    
    buildTunnel();
    buildParticles();
    buildLightning();
    
    window.addEventListener('resize', onWindowResize);
  }

  function onWindowResize() {
    if (!camera || !renderer) return;
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  function buildTunnel() {
    class CustomCurve extends THREE.Curve {
      constructor(scale = 1) {
        super();
        this.scale = scale;
      }
      getPoint(t, optionalTarget = new THREE.Vector3()) {
        const x = Math.sin(t * Math.PI * 2) * 2;
        const y = Math.cos(t * Math.PI * 2) * 2;
        const z = -t * 200;
        return optionalTarget.set(x, y, z).multiplyScalar(this.scale);
      }
    }

    const path = new CustomCurve();
    const radii = [3, 5, 8];
    const colors = [COLORS.gold, COLORS.blue, COLORS.gold];
    
    radii.forEach((radius, i) => {
      const geometry = new THREE.TubeGeometry(path, 100, radius, 16, false);
      const material = new THREE.MeshBasicMaterial({
        color: colors[i],
        wireframe: true,
        transparent: true,
        opacity: 0.15 + (i * 0.1),
        blending: THREE.AdditiveBlending,
        side: THREE.BackSide
      });
      const mesh = new THREE.Mesh(geometry, material);
      
      mesh.userData.originalPositions = new Float32Array(geometry.attributes.position.array);
      
      tunnelMeshes.push(mesh);
      scene.add(mesh);
    });
  }

  function buildParticles() {
    const particleCount = 2000;
    const geometry = new THREE.BufferGeometry();
    particlePositions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    particleSpeeds = new Float32Array(particleCount);
    
    const colorGold = new THREE.Color(COLORS.gold);
    const colorBlue = new THREE.Color(COLORS.blue);
    
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 20;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      particlePositions[i * 3 + 2] = Math.random() * -200 + 20;
      
      const mixedColor = Math.random() > 0.5 ? colorGold : colorBlue;
      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
      
      particleSpeeds[i] = Math.random() * 0.5 + 0.2;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const material = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
    });
    
    particles = new THREE.Points(geometry, material);
    scene.add(particles);
  }

  function buildLightning() {
    for (let i = 0; i < 8; i++) {
      const points = [];
      for (let j = 0; j < 20; j++) {
        points.push(new THREE.Vector3((Math.random() - 0.5) * 5, (Math.random() - 0.5) * 5, -j * 5));
      }
      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      const material = new THREE.LineBasicMaterial({
        color: COLORS.gold,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending
      });
      const line = new THREE.Line(geometry, material);
      line.userData = {
        timer: Math.random() * 2,
        active: false,
        duration: 0.1 + Math.random() * 0.2
      };
      lightningLines.push(line);
      scene.add(line);
    }
  }

  function spawnTimeFragment() {
    if (Math.random() > 0.02) return;
    
    const size = Math.random() * 2 + 1;
    const geometry = new THREE.PlaneGeometry(size, size);
    
    const fragCanvas = document.createElement('canvas');
    fragCanvas.width = 128;
    fragCanvas.height = 128;
    const ctx = fragCanvas.getContext('2d');
    ctx.fillStyle = '#f3b01c';
    ctx.font = '64px Arial';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    const symbols = ['⚡', '⏰', '▲', '◆', '∞'];
    ctx.fillText(symbols[Math.floor(Math.random() * symbols.length)], 64, 64);
    
    const texture = new THREE.CanvasTexture(fragCanvas);
    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(
      (Math.random() - 0.5) * 10,
      (Math.random() - 0.5) * 10,
      camera.position.z - 10 - Math.random() * 20
    );
    
    mesh.userData = {
      birth: performance.now() / 1000,
      life: 0.2
    };
    
    scene.add(mesh);
    timeFragments.push(mesh);
  }

  function startTunnel(onSpeedBreak, onComplete) {
    if (!renderer) init();
    
    onSpeedBreakCallback = onSpeedBreak;
    onCompleteCallback = onComplete;
    
    canvas.style.opacity = '1';
    
    camera.position.set(0, 0, 20);
    camera.rotation.set(0, 0, 0);
    
    isRunning = true;
    startTime = performance.now() / 1000;
    phase = 'tunnel';
    
    animate();
  }

  function stopTunnel() {
    if (canvas) {
      canvas.style.opacity = '0';
    }
    isRunning = false;
    if (animationId) cancelAnimationFrame(animationId);
  }

  function destroy() {
    stopTunnel();
    window.removeEventListener('resize', onWindowResize);
    
    if (canvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
    
    if (renderer) {
      renderer.dispose();
    }
    
    tunnelMeshes.forEach(mesh => {
      mesh.geometry.dispose();
      mesh.material.dispose();
    });
    
    if (particles) {
      particles.geometry.dispose();
      particles.material.dispose();
    }
    
    lightningLines.forEach(line => {
      line.geometry.dispose();
      line.material.dispose();
    });
    
    timeFragments.forEach(frag => {
      frag.geometry.dispose();
      frag.material.map.dispose();
      frag.material.dispose();
    });
    
    tunnelMeshes = [];
    lightningLines = [];
    timeFragments = [];
    scene = null;
    camera = null;
    renderer = null;
    canvas = null;
  }

  function animate() {
    if (!isRunning) return;
    
    animationId = requestAnimationFrame(animate);
    
    const currentTime = performance.now() / 1000;
    const elapsed = currentTime - startTime;
    const dt = 1 / 60; // Fixed timestep approx for logic
    
    let progress = Math.min(elapsed / 5.0, 1.0);
    const easeProgress = Math.pow(progress, 3);
    
    camera.position.z = 20 - (easeProgress * 120);
    
    camera.rotation.z = Math.sin(currentTime) * 0.05;
    camera.position.y = Math.sin(currentTime * 2) * 0.1;
    camera.position.x = Math.cos(currentTime * 1.5) * 0.1;
    
    if (progress > 0.8 && phase === 'tunnel') {
      phase = 'speedbreak';
      if (onSpeedBreakCallback) onSpeedBreakCallback();
      
      tunnelMeshes.forEach(mesh => {
        mesh.scale.set(0.6, 0.6, 1);
      });
    }
    
    if (progress >= 1.0 && phase !== 'done') {
      phase = 'done';
      if (onCompleteCallback) onCompleteCallback();
    }

    const speedMultiplier = phase === 'speedbreak' ? 5 : 1;

    tunnelMeshes.forEach((mesh, index) => {
      mesh.rotation.z = currentTime * 0.2 * (index % 2 === 0 ? 1 : -1);
      
      const posAttr = mesh.geometry.attributes.position;
      const origPos = mesh.userData.originalPositions;
      
      for (let i = 0; i < posAttr.count; i++) {
        const x = origPos[i * 3];
        const y = origPos[i * 3 + 1];
        const z = origPos[i * 3 + 2];
        
        const noiseX = Math.sin(z * 0.1 + currentTime * 2) * 0.2;
        const noiseY = Math.cos(z * 0.1 + currentTime * 2.5) * 0.2;
        
        posAttr.setXYZ(i, x + noiseX, y + noiseY, z);
      }
      posAttr.needsUpdate = true;
    });

    const pPosAttr = particles.geometry.attributes.position;
    for (let i = 0; i < pPosAttr.count; i++) {
      let z = pPosAttr.getZ(i);
      
      z += particleSpeeds[i] * speedMultiplier * 10 * dt;
      
      if (z > camera.position.z + 5) {
        z = camera.position.z - 200;
        pPosAttr.setX(i, (Math.random() - 0.5) * 20);
        pPosAttr.setY(i, (Math.random() - 0.5) * 20);
      }
      
      pPosAttr.setZ(i, z);
    }
    pPosAttr.needsUpdate = true;
    
    lightningLines.forEach(line => {
      line.userData.timer -= dt;
      
      if (line.userData.timer <= 0) {
        if (line.userData.active) {
          line.userData.active = false;
          line.material.opacity = 0;
          line.userData.timer = Math.random() * 1.5;
        } else {
          line.userData.active = true;
          line.material.opacity = 0.8;
          line.userData.timer = line.userData.duration;
          
          line.position.z = camera.position.z - 10 - Math.random() * 50;
          line.position.x = (Math.random() - 0.5) * 10;
          line.position.y = (Math.random() - 0.5) * 10;
          line.rotation.z = Math.random() * Math.PI * 2;
        }
      }
      
      if (line.userData.active) {
        const posAttr = line.geometry.attributes.position;
        for (let i = 1; i < posAttr.count - 1; i++) {
          posAttr.setX(i, posAttr.getX(i) + (Math.random() - 0.5) * 0.5);
          posAttr.setY(i, posAttr.getY(i) + (Math.random() - 0.5) * 0.5);
        }
        posAttr.needsUpdate = true;
      }
    });

    spawnTimeFragment();
    
    for (let i = timeFragments.length - 1; i >= 0; i--) {
      const frag = timeFragments[i];
      const age = currentTime - frag.userData.birth;
      
      if (age > frag.userData.life) {
        scene.remove(frag);
        frag.geometry.dispose();
        frag.material.map.dispose();
        frag.material.dispose();
        timeFragments.splice(i, 1);
      } else {
        frag.lookAt(camera.position);
        frag.material.opacity = Math.sin((age / frag.userData.life) * Math.PI);
      }
    }

    renderer.render(scene, camera);
  }

  window.DC.SpeedForce = { init, startTunnel, stopTunnel, destroy };
})();
