window.DC = window.DC || {};

(function() {
  let scene, camera, renderer;
  let activeState = 'intro'; // 'intro', 'home', 'batman', 'superman'
  
  function init() {
    const canvas = document.querySelector("#atmosphere");
    if (!canvas) return;
    
    // Initialize Three.js Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    
    // Set up Camera (55 deg FOV, near 0.1, far 100)
    camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, 5);
    
    // Initialize WebGLRenderer with performance attributes
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
      precision: "highp"
    });
    
    // Performance limit pixel ratio to 1.5 - 2 max to save GPU fill rate
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(window.innerWidth, window.innerHeight);
    
    // Set premium tone mapping & exposure
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    
    // Listen for resize
    window.addEventListener("resize", onResize);
    
    // Register render loop to the central animation ticker
    if (window.DC.AnimationEngine) {
      window.DC.AnimationEngine.addTickListener(tick);
    }
  }
  
  function onResize() {
    if (!camera || !renderer) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  
  function tick(time, deltaTime, frame) {
    if (!renderer || !scene || !camera) return;
    
    // Safety check: GSAP ticker sends deltaTime in milliseconds
    let dt = deltaTime || 0.016;
    if (dt > 1.0) {
      dt /= 1000;
    }
    dt = Math.min(dt, 0.1); 

    // Update child modules
    if (window.DC.ParticleSystem && typeof window.DC.ParticleSystem.update === 'function') {
      window.DC.ParticleSystem.update(dt, activeState);
    }
    if (window.DC.Lighting && typeof window.DC.Lighting.update === 'function') {
      window.DC.Lighting.update(time, activeState);
    }
    if (window.DC.HeroAnimations && typeof window.DC.HeroAnimations.update === 'function') {
      window.DC.HeroAnimations.update(time, camera, activeState);
    }
    
    // Render the scene
    renderer.render(scene, camera);
  }
  
  function switchState(newState) {
    if (newState === activeState) return;
    activeState = newState;
    
    // Transition background color based on state
    if (!scene) return;
    
    let targetColor = new THREE.Color(0x000000);
    if (newState === 'batman') {
      targetColor = new THREE.Color(0x010204); // Gotham dark navy slate
    } else if (newState === 'superman') {
      targetColor = new THREE.Color(0x040e24); // Metropolis sun-break blue
    } else if (newState === 'flash') {
      targetColor = new THREE.Color(0x1a0304); // Speed force dark crimson red
    } else if (newState === 'home') {
      targetColor = new THREE.Color(0x020202); // Rich ambient black
    }
    
    gsap.to(scene.background, {
      r: targetColor.r,
      g: targetColor.g,
      b: targetColor.b,
      duration: 1.5,
      ease: "power2.out"
    });
  }
  
  window.DC.SceneManager = {
    init,
    getScene: () => scene,
    getCamera: () => camera,
    getRenderer: () => renderer,
    switchState,
    getState: () => activeState
  };
})();
