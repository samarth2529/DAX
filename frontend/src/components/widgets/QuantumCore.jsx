import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const QuantumCore = ({ status }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = Math.max(container.clientWidth || 0, 500);
    let height = Math.max(container.clientHeight || 0, 450);

    // ── 1. THREE.JS SCENE & CAMERA SETUP ──
    const scene = new THREE.Scene();
    
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 15;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ 
        antialias: true, 
        alpha: true,
        powerPreference: 'high-performance'
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.3;
      container.appendChild(renderer.domElement);
    } catch (err) {
      console.error("WebGL initialization error:", err);
      return;
    }

    const blobGroup = new THREE.Group();
    scene.add(blobGroup);

    // ── 2. GPU BUFFER PARTICLES WITH CUSTOM GLSL SHADER (35,000 Particles) ──
    const particleCount = 35000;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const initialData = [];

    const colorCore = new THREE.Color('#ffffff');       // White-gold center
    const colorHigh = new THREE.Color('#fde047');       // Bright Yellow-Gold
    const colorMain = new THREE.Color('#f59e0b');       // Golden Orange
    const colorOuter = new THREE.Color('#d97706');      // Warm Amber
    const colorDeep = new THREE.Color('#92400e');       // Dark Amber

    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      let radius;
      if (u < 0.2) {
        // Core region
        radius = Math.pow(Math.random(), 2) * 1.5;
      } else if (u < 0.75) {
        // Main volumetric structure
        radius = 1.5 + Math.random() * 3.2;
      } else {
        // Outer halo & escaping particles
        radius = 4.7 + Math.random() * 2.2;
      }

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);
      
      // Procedural noise for irregular organic silhouette
      const noise = (Math.sin(theta * 5) * Math.cos(phi * 5)) * 0.45;
      const finalRadius = radius + noise;

      const x = finalRadius * Math.sin(phi) * Math.cos(theta);
      const y = finalRadius * Math.sin(phi) * Math.sin(theta);
      const z = finalRadius * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      let pColor;
      if (radius < 1.2) {
        pColor = colorCore.clone().lerp(colorHigh, radius / 1.2);
      } else if (radius < 3.2) {
        pColor = colorHigh.clone().lerp(colorMain, (radius - 1.2) / 2.0);
      } else {
        pColor = colorMain.clone().lerp(colorOuter, (radius - 3.2) / 3.7);
      }

      colors[i * 3] = pColor.r;
      colors[i * 3 + 1] = pColor.g;
      colors[i * 3 + 2] = pColor.b;

      sizes[i] = (Math.random() * 0.24 + 0.06) * (radius < 2 ? 1.5 : 1.0);

      initialData.push({
        baseX: x, baseY: y, baseZ: z,
        radius: finalRadius,
        orbitSpeed: (Math.random() - 0.5) * 0.016,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Custom Particle GLSL Shaders for Glowing Golden Bloom
    const vertexShader = `
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    const fragmentShader = `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float strength = pow(1.0 - d * 2.0, 1.8);
        gl_FragColor = vec4(vColor * 1.3, strength * 0.85);
      }
    `;

    const particleMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    blobGroup.add(particleSystem);

    // ── 3. CURVED GOLDEN FILAMENTS & NEURAL COMPUTATIONAL PATHWAYS (220 Cables) ──
    const filamentCount = 220;
    const filamentPositions = [];
    const filamentColors = [];

    for (let f = 0; f < filamentCount; f++) {
      const startRadius = 0.15 + Math.random() * 0.4;
      const endRadius = 3.9 + Math.random() * 2.5;
      
      const theta1 = Math.random() * Math.PI * 2;
      const phi1 = Math.random() * Math.PI;
      const theta2 = theta1 + (Math.random() - 0.5) * 2.8;
      const phi2 = phi1 + (Math.random() - 0.5) * 2.8;

      const p1 = new THREE.Vector3(
        startRadius * Math.sin(phi1) * Math.cos(theta1),
        startRadius * Math.sin(phi1) * Math.sin(theta1),
        startRadius * Math.cos(phi1)
      );

      const p2 = new THREE.Vector3(
        (startRadius + endRadius) * 0.5 * Math.sin((phi1 + phi2) * 0.5) * Math.cos((theta1 + theta2) * 0.5) + (Math.random() - 0.5) * 2.0,
        (startRadius + endRadius) * 0.5 * Math.sin((phi1 + phi2) * 0.5) * Math.sin((theta1 + theta2) * 0.5) + (Math.random() - 0.5) * 2.0,
        (startRadius + endRadius) * 0.5 * Math.cos((phi1 + phi2) * 0.5) + (Math.random() - 0.5) * 2.0
      );

      const p3 = new THREE.Vector3(
        endRadius * Math.sin(phi2) * Math.cos(theta2),
        endRadius * Math.sin(phi2) * Math.sin(theta2),
        endRadius * Math.cos(phi2)
      );

      const curve = new THREE.QuadraticBezierCurve3(p1, p2, p3);
      const points = curve.getPoints(24);

      for (let j = 0; j < points.length - 1; j++) {
        filamentPositions.push(
          points[j].x, points[j].y, points[j].z,
          points[j + 1].x, points[j + 1].y, points[j + 1].z
        );

        const col = (j / points.length) > 0.5 ? colorMain : colorHigh;
        filamentColors.push(col.r, col.g, col.b, col.r, col.g, col.b);
      }
    }

    const filamentGeometry = new THREE.BufferGeometry();
    filamentGeometry.setAttribute('position', new THREE.Float32BufferAttribute(filamentPositions, 3));
    filamentGeometry.setAttribute('color', new THREE.Float32BufferAttribute(filamentColors, 3));

    const filamentMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });

    const filamentLines = new THREE.LineSegments(filamentGeometry, filamentMaterial);
    blobGroup.add(filamentLines);

    // ── 4. CONCENTRIC GOLDEN TECHNICAL CIRCUIT RINGS & STRUTS ──
    const ringGroup = new THREE.Group();
    blobGroup.add(ringGroup);

    const numRings = 7;
    for (let r = 0; r < numRings; r++) {
      const ringRadius = 2.2 + r * 0.55;
      const ringSegments = 72;
      const ringPositions = [];

      for (let s = 0; s <= ringSegments; s++) {
        if (Math.random() > 0.12) {
          const angle = (s / ringSegments) * Math.PI * 2;
          const noiseR = ringRadius + (Math.random() - 0.5) * 0.12;
          ringPositions.push(
            noiseR * Math.cos(angle),
            noiseR * Math.sin(angle),
            (Math.random() - 0.5) * 0.1
          );
        }
      }

      const ringGeom = new THREE.BufferGeometry();
      ringGeom.setAttribute('position', new THREE.Float32BufferAttribute(ringPositions, 3));

      const ringMat = new THREE.LineBasicMaterial({
        color: r % 2 === 0 ? 0xfbbf24 : 0xf59e0b,
        transparent: true,
        opacity: 0.55 - r * 0.05,
        blending: THREE.AdditiveBlending,
      });

      const ringMesh = new THREE.Line(ringGeom, ringMat);
      ringMesh.rotation.x = Math.random() * Math.PI;
      ringMesh.rotation.y = Math.random() * Math.PI;
      ringGroup.add(ringMesh);
    }

    // ── 5. VOLUMETRIC CENTRAL WHITE-GOLD CORE WITH RADIAL SPOKES ──
    const coreMeshGroup = new THREE.Group();
    blobGroup.add(coreMeshGroup);

    // White Core Center
    const coreGeom = new THREE.SphereGeometry(0.85, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
    });
    const coreSphere = new THREE.Mesh(coreGeom, coreMat);
    coreMeshGroup.add(coreSphere);

    // Golden Halo Shell
    const coreGlowGeom = new THREE.SphereGeometry(1.5, 32, 32);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      color: 0xfbbf24,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const coreGlowSphere = new THREE.Mesh(coreGlowGeom, coreGlowMat);
    coreMeshGroup.add(coreGlowSphere);

    // Radial Core Spokes (\ | / --- ◉ --- / | \)
    const spokeCount = 20;
    const spokePositions = [];
    for (let k = 0; k < spokeCount; k++) {
      const angle = (k / spokeCount) * Math.PI * 2;
      const dirX = Math.cos(angle);
      const dirY = Math.sin(angle);
      spokePositions.push(0, 0, 0, dirX * 2.4, dirY * 2.4, (Math.random() - 0.5) * 0.6);
    }
    const spokeGeom = new THREE.BufferGeometry();
    spokeGeom.setAttribute('position', new THREE.Float32BufferAttribute(spokePositions, 3));
    const spokeMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });
    const spokeLines = new THREE.LineSegments(spokeGeom, spokeMat);
    coreMeshGroup.add(spokeLines);

    // ── 6. ANIMATION LOOP & STATUS REACTIVITY ──
    let clock = new THREE.Clock();
    let animFrameId;

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Multi-layer rotational speeds
      blobGroup.rotation.y = elapsedTime * 0.08;
      blobGroup.rotation.x = Math.sin(elapsedTime * 0.05) * 0.15;

      ringGroup.children.forEach((ring, idx) => {
        ring.rotation.z += 0.003 * (idx % 2 === 0 ? 1 : -1);
        ring.rotation.x += 0.002 * (idx % 3 === 0 ? 1 : -1);
      });

      filamentLines.rotation.y = -elapsedTime * 0.05;
      filamentLines.rotation.z = elapsedTime * 0.03;

      // Status-reactive core breathing pulse
      const pulseSpeed = status === 'LISTENING' ? 4 : status === 'THINKING' ? 3 : 1.5;
      const pulseScale = 1 + Math.sin(elapsedTime * pulseSpeed) * (status === 'LISTENING' ? 0.25 : 0.12);
      coreMeshGroup.scale.set(pulseScale, pulseScale, pulseScale);
      spokeLines.rotation.z = elapsedTime * 0.6;

      // Update particle orbital velocities
      const posAttr = particleGeometry.attributes.position;
      const posArray = posAttr.array;

      for (let i = 0; i < particleCount; i++) {
        const data = initialData[i];
        const cosO = Math.cos(data.orbitSpeed);
        const sinO = Math.sin(data.orbitSpeed);
        
        let x = posArray[i * 3];
        let z = posArray[i * 3 + 2];
        
        posArray[i * 3] = x * cosO - z * sinO;
        posArray[i * 3 + 2] = z * cosO + x * sinO;
      }

      posAttr.needsUpdate = true;

      // Subtle camera drift
      camera.position.x = Math.sin(elapsedTime * 0.3) * 0.5;
      camera.position.y = Math.cos(elapsedTime * 0.2) * 0.3;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      animFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      width = Math.max(container.clientWidth || 0, 500);
      height = Math.max(container.clientHeight || 0, 450);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(animFrameId);
      resizeObserver.disconnect();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      filamentGeometry.dispose();
      filamentMaterial.dispose();
      spokeGeom.dispose();
      spokeMat.dispose();
      coreGeom.dispose();
      coreMat.dispose();
      coreGlowGeom.dispose();
      coreGlowMat.dispose();
    };
  }, [status]);

  return (
    <div className="relative w-full h-full min-h-[380px] min-w-[380px] flex items-center justify-center pointer-events-auto select-none overflow-hidden">
      {/* Three.js GPU Container */}
      <div ref={containerRef} className="w-full h-full min-h-[380px] flex items-center justify-center z-10" />

      {/* Subtitle Label under Core */}
      <div className="absolute bottom-2 font-mono text-[9px] font-bold tracking-[0.3em] text-[#f59e0b] uppercase neon-gold z-20 drop-shadow-[0_0_8px_#f59e0b]">
        DAX QUANTUM CORE
      </div>
    </div>
  );
};

export default QuantumCore;
