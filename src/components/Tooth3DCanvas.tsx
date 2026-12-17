import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function Tooth3DCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 480;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xdbeafe, 1.1);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimTeal = new THREE.PointLight(0x14b8a6, 6, 15);
    rimTeal.position.set(-3.5, 2, 2.5);
    scene.add(rimTeal);

    const rimBlue = new THREE.PointLight(0x38bdf8, 5, 15);
    rimBlue.position.set(3.5, -2.5, 2);
    scene.add(rimBlue);

    // Sculpted 3D Molar Tooth Group
    const toothGroup = new THREE.Group();
    scene.add(toothGroup);

    const enamelMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.14,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.35,
      iridescenceIOR: 1.3,
    });

    // Main Crown Body
    const crownGeo = new THREE.CylinderGeometry(0.95, 0.78, 1.15, 40, 12);
    const pos = crownGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);
      // Soft rounded bulge around middle & subtle cusp indentation on top
      const bulge = 1 + 0.12 * Math.cos((y / 0.575) * (Math.PI / 2));
      const angle = Math.atan2(z, x);
      const cusp = y > 0.35 ? 1 + 0.06 * Math.cos(4 * angle) : 1;
      pos.setXYZ(i, x * bulge * cusp, y, z * bulge * cusp);
    }
    crownGeo.computeVertexNormals();
    const crown = new THREE.Mesh(crownGeo, enamelMat);
    crown.position.y = 0.45;
    toothGroup.add(crown);

    // 4 Rounded Crown Cusps
    const cuspGeo = new THREE.SphereGeometry(0.48, 28, 28);
    const cuspOffsets: [number, number, number][] = [
      [-0.42, 0.96, -0.38],
      [0.42, 0.96, -0.38],
      [-0.42, 0.96, 0.38],
      [0.42, 0.96, 0.38],
    ];
    for (const [cx, cy, cz] of cuspOffsets) {
      const cusp = new THREE.Mesh(cuspGeo, enamelMat);
      cusp.scale.set(1.08, 0.68, 1.08);
      cusp.position.set(cx, cy, cz);
      toothGroup.add(cusp);
    }

    // 2 Sculpted Roots
    const rootGeo = new THREE.ConeGeometry(0.36, 1.35, 28);
    const leftRoot = new THREE.Mesh(rootGeo, enamelMat);
    leftRoot.position.set(-0.36, -0.68, 0);
    leftRoot.rotation.x = Math.PI;
    leftRoot.rotation.z = -0.14;
    toothGroup.add(leftRoot);

    const rightRoot = new THREE.Mesh(rootGeo, enamelMat);
    rightRoot.position.set(0.36, -0.68, 0);
    rightRoot.rotation.x = Math.PI;
    rightRoot.rotation.z = 0.14;
    toothGroup.add(rightRoot);

    // Glowing Orbital Rings
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      emissive: 0x0d9488,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.8,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.025, 16, 100), ringMat1);
    ring1.rotation.x = Math.PI * 0.38;
    ring1.rotation.y = Math.PI * 0.12;
    scene.add(ring1);

    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.8,
      roughness: 0.25,
      metalness: 0.8,
    });
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(2.3, 0.018, 16, 100), ringMat2);
    ring2.rotation.x = -Math.PI * 0.32;
    ring2.rotation.y = -Math.PI * 0.2;
    scene.add(ring2);

    // Floating Micro-Sparkles
    const particleCount = 110;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.1 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pPositions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      pPositions[i * 3 + 1] = radius * Math.sin(phi);
      pPositions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x5eead4,
      size: 0.055,
      transparent: true,
      opacity: 0.75,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Interactive Drag + Mouse Parallax
    let targetRotX = 0.08;
    let targetRotY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        targetRotY += dx * 0.01;
        targetRotX = Math.max(-0.7, Math.min(0.7, targetRotX + dy * 0.008));
        prevX = e.clientX;
        prevY = e.clientY;
      } else {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        targetRotX = 0.08 + ny * 0.22;
        targetRotY += nx * 0.015;
      }
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!isDragging) {
        targetRotY += 0.006;
      }

      toothGroup.rotation.y += (targetRotY - toothGroup.rotation.y) * 0.08;
      toothGroup.rotation.x += (targetRotX - toothGroup.rotation.x) * 0.08;
      toothGroup.position.y = Math.sin(t * 1.6) * 0.14;

      ring1.rotation.z = t * 0.35;
      ring2.rotation.z = -t * 0.25;
      particles.rotation.y = t * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frameId);
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (dom.parentElement === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div className="hero-3d-wrapper">
      <div ref={containerRef} className="hero-3d-canvas" />
      <div className="hero-3d-hint">Drag to rotate 3D tooth model</div>
    </div>
  );
}
