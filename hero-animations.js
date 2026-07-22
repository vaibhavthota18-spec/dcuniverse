window.DC = window.DC || {};

(function() {
  let introMeshes = {};
  
  // Camera Shake State
  let shakeTimeRemaining = 0;
  let shakeIntensity = 0;
  let shakeOffset = { x: 0, y: 0, z: 0 };
  
  // 1. Initialize 3D DC Emblem and Shards for Space Intro
  function initIntroMeshes() {
    const scene = window.DC.SceneManager.getScene();
    if (!scene) return;
    
    // Clear any existing intro meshes
    Object.values(introMeshes).forEach(mesh => {
      if (mesh && mesh.parent) scene.remove(mesh);
    });
    introMeshes = {};
    
    // ----------------------------------------------------
    // Create the completed 3D Metallic DC Logo Group
    // ----------------------------------------------------
    const logoGroup = new THREE.Group();
    logoGroup.position.set(0, 0.2, -2.2);
    logoGroup.scale.set(0.1, 0.1, 0.1); // Starts scaled down
    
    // Premium Metallic Material
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xe2ebf5, // Steel silver
      metalness: 0.98,
      roughness: 0.22,
      transparent: true,
      opacity: 0, // Starts transparent
      side: THREE.DoubleSide
    });
    
    // Gold Trim Material
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xdfb542, // Warm gold highlights
      metalness: 0.95,
      roughness: 0.25,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });
    
    // A. Outer Metallic Torus Ring
    const ringGeo = new THREE.TorusGeometry(1.2, 0.08, 16, 80);
    const ringMesh = new THREE.Mesh(ringGeo, metalMat);
    logoGroup.add(ringMesh);
    
    // B. Inner Thin Gold Backing Plate
    const plateGeo = new THREE.CylinderGeometry(1.15, 1.15, 0.04, 64);
    plateGeo.rotateX(Math.PI / 2); // Rotate to face camera
    const plateMesh = new THREE.Mesh(plateGeo, goldMat);
    plateMesh.position.z = -0.04;
    logoGroup.add(plateMesh);
    
    // C. Letter "D" Vector Path Shape
    const dShape = new THREE.Shape();
    dShape.moveTo(-0.52, 0.5);
    dShape.lineTo(-0.15, 0.5);
    dShape.quadraticCurveTo(0.28, 0.5, 0.28, 0.0);
    dShape.quadraticCurveTo(0.28, -0.5, -0.15, -0.5);
    dShape.lineTo(-0.52, -0.5);
    dShape.lineTo(-0.52, 0.5);
    
    // Hollow inner D cutout
    const dHole = new THREE.Path();
    dHole.moveTo(-0.34, 0.32);
    dHole.lineTo(-0.15, 0.32);
    dHole.quadraticCurveTo(0.1, 0.32, 0.1, 0.0);
    dHole.quadraticCurveTo(0.1, -0.32, -0.15, -0.32);
    dHole.lineTo(-0.34, -0.32);
    dHole.lineTo(-0.34, 0.32);
    dShape.holes.push(dHole);
    
    // D. Letter "C" Vector Path Shape
    const cShape = new THREE.Shape();
    cShape.moveTo(0.52, 0.34);
    cShape.quadraticCurveTo(0.52, 0.5, 0.22, 0.5);
    cShape.quadraticCurveTo(-0.18, 0.5, -0.18, 0.0);
    cShape.quadraticCurveTo(-0.18, -0.5, 0.22, -0.5);
    cShape.quadraticCurveTo(0.52, -0.5, 0.52, -0.34);
    cShape.lineTo(0.35, -0.28);
    cShape.quadraticCurveTo(0.28, -0.34, 0.22, -0.34);
    cShape.quadraticCurveTo(0.0, -0.34, 0.0, 0.0);
    cShape.quadraticCurveTo(0.0, 0.34, 0.22, 0.34);
    cShape.quadraticCurveTo(0.28, 0.34, 0.35, 0.28);
    cShape.lineTo(0.52, 0.34);
    
    // Extrude settings for 3D letters
    const extrudeSettings = { depth: 0.12, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.02, bevelThickness: 0.02 };
    
    const dGeo = new THREE.ExtrudeGeometry(dShape, extrudeSettings);
    dGeo.center();
    const dMesh = new THREE.Mesh(dGeo, metalMat);
    dMesh.position.set(-0.32, 0.02, 0.04);
    logoGroup.add(dMesh);
    
    const cGeo = new THREE.ExtrudeGeometry(cShape, extrudeSettings);
    cGeo.center();
    const cMesh = new THREE.Mesh(cGeo, metalMat);
    cMesh.position.set(0.32, 0.02, 0.04);
    logoGroup.add(cMesh);
    
    scene.add(logoGroup);
    introMeshes.logo = logoGroup;
    
    // ----------------------------------------------------
    // Create the Assembly Metal Fragments Group
    // ----------------------------------------------------
    const fragmentsGroup = new THREE.Group();
    fragmentsGroup.position.set(0, 0.2, -2.2);
    
    const shardCount = 38;
    const shardGeo = new THREE.OctahedronGeometry(0.06);
    const shardsArray = [];
    
    for (let i = 0; i < shardCount; i++) {
      const shardMat = new THREE.MeshStandardMaterial({
        color: 0xaec2d9,
        metalness: 0.95,
        roughness: 0.26,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide
      });
      
      const mesh = new THREE.Mesh(shardGeo, shardMat);
      
      // Position randomly in a spherical shell around the center
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const radius = 3.6 + Math.random() * 0.9;
      
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi) - 0.5;
      
      mesh.position.set(x, y, z);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      
      // Store initial parameters for animation drive
      mesh.userData = {
        startX: x,
        startY: y,
        startZ: z,
        targetX: (Math.random() - 0.5) * 0.9,
        targetY: (Math.random() - 0.5) * 0.9,
        targetZ: (Math.random() - 0.5) * 0.2,
        rotSpeedX: (Math.random() - 0.5) * 2.5,
        rotSpeedY: (Math.random() - 0.5) * 2.5
      };
      
      fragmentsGroup.add(mesh);
      shardsArray.push(mesh);
    }
    
    scene.add(fragmentsGroup);
    introMeshes.fragments = fragmentsGroup;
    introMeshes.shardsList = shardsArray; // expose directly
  }
  
  // Set up mouse-tracking 3D Card Tilts
  function setupInteractiveCards() {
    const cards = document.querySelectorAll(".hero-card, .story-card, .glass");
    cards.forEach(card => {
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const x = (e.clientX - rect.left) / width - 0.5;
        const y = (e.clientY - rect.top) / height - 0.5;
        
        const maxRotation = card.classList.contains("hero-card") ? 7 : 10;
        
        gsap.to(card, {
          rotateY: x * maxRotation,
          rotateX: -y * maxRotation,
          translateY: -4,
          transformPerspective: 800,
          duration: 0.45,
          ease: "power2.out",
          overwrite: "auto"
        });
      });
      
      card.addEventListener("pointerleave", () => {
        gsap.to(card, {
          rotateY: 0,
          rotateX: 0,
          translateY: 0,
          duration: 0.65,
          ease: "power3.out",
          overwrite: "auto"
        });
      });
    });
  }
  
  // Story Cards accordion expansion
  function setupAccordion() {
    const decks = document.querySelectorAll(".section-deck");
    decks.forEach(deck => {
      const cards = deck.querySelectorAll(".story-card");
      cards.forEach(card => {
        card.addEventListener("click", () => {
          if (card.classList.contains("is-open")) return;
          
          cards.forEach(c => {
            if (c !== card) {
              c.classList.remove("is-open");
              gsap.to(c, { flexGrow: 1, duration: 0.6, ease: "power3.out" });
            }
          });
          
          card.classList.add("is-open");
          gsap.to(card, { flexGrow: 2.1, duration: 0.75, ease: "power3.out" });
        });
      });
    });
  }
  
  // Skyline drift parallax
  function setupParallax() {
    const skylines = document.querySelectorAll(".skyline");
    window.addEventListener("scroll", () => {
      const scrollY = window.scrollY;
      skylines.forEach(sky => {
        const rate = sky.classList.contains("skyline--gotham") ? 0.25 : 0.15;
        gsap.to(sky, { y: scrollY * rate, duration: 0.1, ease: "none" });
      });
    });
  }
  
  function triggerCameraShake(duration, intensity) {
    shakeTimeRemaining = duration;
    shakeIntensity = intensity;
  }
  
  function update(time, camera, state) {
    // 1. Slow idle rotation of DC Logo emblem in space
    if (introMeshes.logo && introMeshes.logo.visible) {
      introMeshes.logo.rotation.y = Math.sin(time * 0.35) * 0.08;
      introMeshes.logo.rotation.x = Math.cos(time * 0.25) * 0.05;
    }
    
    // 2. Slow rotation of assembly shards while they exist
    if (introMeshes.shardsList && state === 'intro') {
      introMeshes.shardsList.forEach(mesh => {
        mesh.rotation.x += mesh.userData.rotSpeedX * 0.016;
        mesh.rotation.y += mesh.userData.rotSpeedY * 0.016;
      });
    }
    
    // 3. Process Camera Shakes (noise calculation)
    if (shakeTimeRemaining > 0) {
      shakeTimeRemaining -= 0.016;
      
      shakeOffset.x = (Math.random() - 0.5) * shakeIntensity;
      shakeOffset.y = (Math.random() - 0.5) * shakeIntensity;
      shakeOffset.z = (Math.random() - 0.5) * shakeIntensity;
      
      camera.position.x += shakeOffset.x;
      camera.position.y += shakeOffset.y;
      camera.position.z += shakeOffset.z;
      
      shakeIntensity *= 0.93;
    } else {
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 0, 0.06);
      if (state !== 'superman' && state !== 'batman') {
        camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0, 0.06);
      }
    }
  }
  
  window.DC.HeroAnimations = {
    initIntroMeshes,
    getIntroMeshes: () => introMeshes,
    setupInteractiveCards,
    setupAccordion,
    setupParallax,
    triggerCameraShake,
    update
  };
})();
