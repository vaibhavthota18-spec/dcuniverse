window.DC = window.DC || {};

(function() {
  let ambientLight, directionalLight, logoLight, lightningLight, sunLight, speedForceLight;
  let shaftsContainer;
  let sunDiskMesh;
  
  function init() {
    const scene = window.DC.SceneManager.getScene();
    if (!scene) return;
    
    // 1. Base Lights (Start dim for deep space)
    ambientLight = new THREE.AmbientLight(0xffffff, 0.12);
    scene.add(ambientLight);
    
    // Directional Light
    directionalLight = new THREE.DirectionalLight(0xffffff, 0.45);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);
    
    // 2. Logo Sweep Light (Golden reflections)
    logoLight = new THREE.PointLight(0xffdf85, 0, 10);
    logoLight.position.set(-6, 0.5, -2.0); // aligned with logo group z-index
    scene.add(logoLight);
    
    // 3. Gotham Lightning Flash Light
    lightningLight = new THREE.PointLight(0xdbe9ff, 0, 60);
    lightningLight.position.set(0, 10, -5);
    scene.add(lightningLight);
    
    // 4. Metropolis Sun Light
    sunLight = new THREE.DirectionalLight(0xfffae6, 0);
    sunLight.position.set(-8, 8, -6);
    scene.add(sunLight);

    // 4.5. Speed Force Pulsing Light (Golden)
    speedForceLight = new THREE.PointLight(0xf3b01c, 0, 50);
    speedForceLight.position.set(0, 5, -3);
    scene.add(speedForceLight);
    
    // 5. Volumetric Light Shafts (Blue Rim Lighting)
    shaftsContainer = new THREE.Group();
    scene.add(shaftsContainer);
    
    const shaftGeo = new THREE.CylinderGeometry(0.05, 2.0, 15, 16, 1, true);
    shaftGeo.translate(0, -7.5, 0); // pivot offset
    
    const shaftCount = 4;
    for (let i = 0; i < shaftCount; i++) {
      const shaftMat = new THREE.MeshBasicMaterial({
        color: 0x3b82f6, // Faint blue rim lighting
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false
      });
      const mesh = new THREE.Mesh(shaftGeo, shaftMat);
      // Position behind the logo (z = -2.5)
      mesh.position.set((Math.random() - 0.5) * 3, 5.5, -2.5);
      mesh.rotation.z = (Math.random() - 0.5) * 0.4 - 0.2;
      mesh.rotation.x = (Math.random() - 0.5) * 0.3;
      mesh.scale.set(1, Math.random() * 0.4 + 0.8, 1);
      
      mesh.userData = {
        baseRotZ: mesh.rotation.z,
        baseRotX: mesh.rotation.x,
        speed: Math.random() * 0.2 + 0.1,
        offset: Math.random() * 80
      };
      
      shaftsContainer.add(mesh);
    }
    
    // 6. 3D Sun Disk (for Metropolis background)
    const sunDiskGeo = new THREE.RingGeometry(0.01, 1.5, 32);
    const sunDiskTexture = createGlowTexture();
    const sunDiskMat = new THREE.MeshBasicMaterial({
      map: sunDiskTexture,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    sunDiskMesh = new THREE.Mesh(sunDiskGeo, sunDiskMat);
    sunDiskMesh.position.set(-6, 5, -8);
    scene.add(sunDiskMesh);
  }
  
  function createGlowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
    grad.addColorStop(0.25, 'rgba(255, 253, 235, 0.7)');
    grad.addColorStop(0.6, 'rgba(255, 245, 210, 0.2)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(canvas);
  }
  
  function update(time, state) {
    // 1. Animate Volumetric Light Shafts
    if (shaftsContainer) {
      const showShafts = (state === 'intro' || state === 'superman' || state === 'flash-transition');
      shaftsContainer.children.forEach((mesh, index) => {
        const wave = Math.sin(time * mesh.userData.speed + mesh.userData.offset);
        mesh.rotation.z = mesh.userData.baseRotZ + wave * 0.08;
        mesh.rotation.x = mesh.userData.baseRotX + Math.cos(time * 0.15 + index) * 0.05;
        
        let targetOpacity = 0;
        if (showShafts) {
          targetOpacity = (state === 'superman') ? 0.03 : 0.075;
        }
        mesh.material.opacity = THREE.MathUtils.lerp(mesh.material.opacity, targetOpacity, 0.03);
      });
    }
    
    // 2. Adjust base lights depending on state
    if (state === 'batman') {
      ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, 0.18, 0.03);
      directionalLight.intensity = THREE.MathUtils.lerp(directionalLight.intensity, 0.35, 0.03);
      if (Math.random() < 0.004) {
        triggerLightning();
      }
    } else if (state === 'superman') {
      ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, 0.78, 0.03);
      directionalLight.intensity = THREE.MathUtils.lerp(directionalLight.intensity, 1.45, 0.03);
    } else if (state === 'flash' || state === 'flash-transition') {
      ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, 0.58, 0.03);
      directionalLight.intensity = THREE.MathUtils.lerp(directionalLight.intensity, 1.15, 0.03);
      if (Math.random() < 0.015) {
        triggerFlashLightning();
      }
    } else if (state === 'home') {
      ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, 0.45, 0.03);
      directionalLight.intensity = THREE.MathUtils.lerp(directionalLight.intensity, 0.90, 0.03);
    } else { // 'intro'
      ambientLight.intensity = THREE.MathUtils.lerp(ambientLight.intensity, 0.12, 0.03);
      directionalLight.intensity = THREE.MathUtils.lerp(directionalLight.intensity, 0.55, 0.03);
    }
  }
  
  function triggerLightning() {
    if (!lightningLight) return;
    const timeline = gsap.timeline();
    timeline.to(lightningLight, { intensity: 48, duration: 0.05 });
    timeline.to(lightningLight, { intensity: 4, duration: 0.12 });
    timeline.to(lightningLight, { intensity: 32, duration: 0.08 });
    timeline.to(lightningLight, { intensity: 0, duration: 0.65, ease: "power2.in" });
  }

  function triggerFlashLightning() {
    if (!speedForceLight) return;
    const timeline = gsap.timeline();
    timeline.to(speedForceLight, { intensity: 36, duration: 0.04 });
    timeline.to(speedForceLight, { intensity: 3, duration: 0.1 });
    timeline.to(speedForceLight, { intensity: 24, duration: 0.06 });
    timeline.to(speedForceLight, { intensity: 0, duration: 0.45, ease: "power1.in" });
  }
  
  function triggerSunburst(show) {
    if (!sunDiskMesh || !sunLight) return;
    if (show) {
      gsap.to(sunLight, { intensity: 2.2, duration: 2.5, ease: "power1.out" });
      gsap.to(sunDiskMesh.material, { opacity: 0.9, duration: 2.0, ease: "power2.out" });
      gsap.to(sunDiskMesh.scale, { x: 1.3, y: 1.3, duration: 2.5, ease: "power1.out" });
    } else {
      gsap.to(sunLight, { intensity: 0, duration: 1.2 });
      gsap.to(sunDiskMesh.material, { opacity: 0, duration: 1.0 });
      gsap.to(sunDiskMesh.scale, { x: 0.1, y: 0.1, duration: 1.0 });
    }
  }
  
  // Sweep gold light across metallic emblem face during assembly climax
  function sweepLogoLight() {
    if (!logoLight) return;
    logoLight.position.set(-5, 0.4, -2.0); // aligned with emblem z-position
    logoLight.intensity = 0;
    
    const timeline = gsap.timeline();
    timeline.to(logoLight, { intensity: 24, duration: 0.6, ease: "power1.out" });
    timeline.to(logoLight.position, { x: 5, duration: 1.8, ease: "power2.inOut" }, 0);
    timeline.to(logoLight, { intensity: 0, duration: 0.8, ease: "power1.in" }, 1.2);
  }
  
  window.DC.Lighting = {
    init,
    update,
    triggerLightning,
    triggerFlashLightning,
    triggerSunburst,
    sweepLogoLight
  };
})();
