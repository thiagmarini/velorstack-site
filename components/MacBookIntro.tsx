"use client";

import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import gsap from "gsap";

interface MacBookIntroProps {
  onComplete: () => void;
}

export default function MacBookIntro({ onComplete }: MacBookIntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;
  const cleanedUp = useRef(false);

  const init = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    // ==================== SCENE SETUP ====================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#0a0a0a");

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0.6, 4.2);
    camera.lookAt(0, 0.2, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // ==================== LIGHTING ====================
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.2);
    keyLight.position.set(3, 5, 4);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x8888ff, 0.3);
    fillLight.position.set(-3, 2, 2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 0.6);
    rimLight.position.set(0, 3, -3);
    scene.add(rimLight);

    // Subtle green accent light
    const accentLight = new THREE.PointLight(0x22c55e, 0.3, 10);
    accentLight.position.set(0, 0.5, 2);
    scene.add(accentLight);

    // ==================== MATERIALS ====================
    const bodyMaterial = new THREE.MeshStandardMaterial({
      color: 0x2a2a2a,
      metalness: 0.85,
      roughness: 0.2,
    });

    const screenBezelMaterial = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.5,
      roughness: 0.3,
    });

    const keyboardMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.3,
      roughness: 0.6,
    });

    // ==================== MACBOOK BASE ====================
    const macbookGroup = new THREE.Group();

    // Base body
    const baseGeo = new THREE.BoxGeometry(2.8, 0.06, 1.8);
    const base = new THREE.Mesh(baseGeo, bodyMaterial);
    base.position.y = 0.03;
    base.castShadow = true;
    base.receiveShadow = true;
    macbookGroup.add(base);

    // Front rounded edge
    const frontEdgeGeo = new THREE.CylinderGeometry(0.03, 0.03, 2.8, 16, 1, false, 0, Math.PI);
    const frontEdge = new THREE.Mesh(frontEdgeGeo, bodyMaterial);
    frontEdge.rotation.z = Math.PI / 2;
    frontEdge.rotation.x = Math.PI / 2;
    frontEdge.position.set(0, 0.03, 0.9);
    macbookGroup.add(frontEdge);

    // Keyboard area
    const kbGeo = new THREE.PlaneGeometry(2.4, 1.2);
    const kb = new THREE.Mesh(kbGeo, keyboardMaterial);
    kb.rotation.x = -Math.PI / 2;
    kb.position.set(0, 0.061, -0.05);
    macbookGroup.add(kb);

    // Trackpad
    const trackpadGeo = new THREE.PlaneGeometry(0.8, 0.55);
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: 0x222222,
      metalness: 0.4,
      roughness: 0.4,
    });
    const trackpad = new THREE.Mesh(trackpadGeo, trackpadMat);
    trackpad.rotation.x = -Math.PI / 2;
    trackpad.position.set(0, 0.062, 0.35);
    macbookGroup.add(trackpad);

    // ==================== SCREEN LID ====================
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.06, -0.88);

    // Lid angle (slightly open, like 110 degrees)
    const lidAngle = -Math.PI * 0.39;

    // Lid body
    const lidGeo = new THREE.BoxGeometry(2.8, 1.85, 0.05);
    const lid = new THREE.Mesh(lidGeo, bodyMaterial);
    lid.position.y = 0.925;
    lid.castShadow = true;
    lidGroup.add(lid);

    // Screen bezel
    const bezelGeo = new THREE.BoxGeometry(2.65, 1.7, 0.005);
    const bezel = new THREE.Mesh(bezelGeo, screenBezelMaterial);
    bezel.position.set(0, 0.925, 0.028);
    lidGroup.add(bezel);

    // ==================== SCREEN CONTENT (canvas texture) ====================
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 1920;
    screenCanvas.height = 1200;
    const sctx = screenCanvas.getContext("2d")!;

    // Draw a dark website mockup
    function drawScreen() {
      const w = screenCanvas.width;
      const h = screenCanvas.height;

      // Background
      sctx.fillStyle = "#0a0a0a";
      sctx.fillRect(0, 0, w, h);

      // Navbar bar
      sctx.fillStyle = "#111111";
      sctx.fillRect(0, 0, w, 70);
      sctx.fillStyle = "#f0f0f0";
      sctx.font = "bold 28px sans-serif";
      sctx.fillText("VelorStack", 40, 46);

      // Green CTA button in navbar
      sctx.fillStyle = "#22c55e";
      roundRect(sctx, w - 280, 15, 240, 40, 20);
      sctx.fillStyle = "#0a0a0a";
      sctx.font = "bold 16px sans-serif";
      sctx.fillText("Fale com um consultor  >", w - 260, 42);

      // Hero area - gradient
      const heroGrad = sctx.createLinearGradient(0, 70, 0, 700);
      heroGrad.addColorStop(0, "#111111");
      heroGrad.addColorStop(1, "#0a0a0a");
      sctx.fillStyle = heroGrad;
      sctx.fillRect(0, 70, w, 630);

      // Grid dots
      sctx.fillStyle = "rgba(34, 197, 94, 0.06)";
      for (let x = 100; x < w - 100; x += 40) {
        for (let y = 150; y < 600; y += 40) {
          sctx.beginPath();
          sctx.arc(x, y, 1, 0, Math.PI * 2);
          sctx.fill();
        }
      }

      // Small green pill label
      sctx.fillStyle = "rgba(34, 197, 94, 0.15)";
      roundRect(sctx, w / 2 - 200, 200, 400, 36, 18);
      sctx.fillStyle = "#22c55e";
      sctx.font = "500 14px sans-serif";
      sctx.textAlign = "center";
      sctx.fillText("Desenvolvimento de Estruturas Tecnologicas Premium", w / 2, 224);

      // Main heading
      sctx.fillStyle = "#f0f0f0";
      sctx.font = "bold 56px sans-serif";
      sctx.textAlign = "center";
      sctx.fillText("Tecnologia que gera resultado.", w / 2, 330);
      sctx.fillText("Nao promessas.", w / 2, 400);

      // Subtitle
      sctx.fillStyle = "#aaaaaa";
      sctx.font = "400 20px sans-serif";
      sctx.fillText("Estruturas sob medida para empresas que exigem", w / 2, 460);
      sctx.fillText("performance real. Do diagnostico a entrega.", w / 2, 490);

      // Two CTA buttons
      sctx.fillStyle = "#22c55e";
      roundRect(sctx, w / 2 - 260, 530, 240, 48, 24);
      sctx.fillStyle = "#0a0a0a";
      sctx.font = "bold 16px sans-serif";
      sctx.fillText("Fale com um consultor", w / 2 - 140, 560);

      sctx.fillStyle = "transparent";
      sctx.strokeStyle = "#22c55e";
      sctx.lineWidth = 2;
      roundRectStroke(sctx, w / 2 + 20, 530, 240, 48, 24);
      sctx.fillStyle = "#22c55e";
      sctx.fillText("Ver nossos cases", w / 2 + 140, 560);

      // Trust bar
      sctx.fillStyle = "rgba(36, 36, 36, 0.5)";
      sctx.fillRect(0, 700, w, 60);
      sctx.fillStyle = "#888888";
      sctx.font = "400 14px sans-serif";
      const companies = ["TechCorp", "Nexus AI", "DataFlow", "CloudSync", "FocaAI"];
      companies.forEach((c, i) => {
        sctx.fillText(c, 200 + i * 300, 735);
      });

      // Stats section hint
      sctx.fillStyle = "#111111";
      sctx.fillRect(0, 760, w, 300);
      sctx.fillStyle = "#1a1a1a";
      roundRect(sctx, 60, 800, w - 120, 220, 16);

      // Stats
      sctx.fillStyle = "#f0f0f0";
      sctx.font = "bold 48px sans-serif";
      sctx.fillText("20+", w / 4, 900);
      sctx.fillText("1M+", w / 2, 900);
      sctx.fillText("100%", (w * 3) / 4, 900);

      sctx.fillStyle = "#888888";
      sctx.font = "400 14px sans-serif";
      sctx.fillText("Projetos entregues", w / 4, 940);
      sctx.fillText("Faturados pelos clientes", w / 2, 940);
      sctx.fillText("Foco em resultado", (w * 3) / 4, 940);

      // Green underlines
      sctx.fillStyle = "#22c55e";
      [w / 4, w / 2, (w * 3) / 4].forEach((x) => {
        sctx.fillRect(x - 30, 910, 60, 3);
      });

      sctx.textAlign = "start";
    }

    function roundRect(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.fill();
    }

    function roundRectStroke(
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number
    ) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
      ctx.stroke();
    }

    drawScreen();

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.minFilter = THREE.LinearFilter;
    screenTexture.magFilter = THREE.LinearFilter;
    screenTexture.colorSpace = THREE.SRGBColorSpace;

    const screenMaterial = new THREE.MeshBasicMaterial({
      map: screenTexture,
    });

    // Screen display plane
    const screenGeo = new THREE.PlaneGeometry(2.5, 1.56);
    const screen = new THREE.Mesh(screenGeo, screenMaterial);
    screen.position.set(0, 0.925, 0.03);
    lidGroup.add(screen);

    // Apple logo (subtle glow)
    const logoGeo = new THREE.CircleGeometry(0.12, 32);
    const logoMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 0.3,
      metalness: 0.9,
      roughness: 0.1,
    });
    const logo = new THREE.Mesh(logoGeo, logoMat);
    logo.position.set(0, 0.925, -0.026);
    logo.rotation.y = Math.PI;
    lidGroup.add(logo);

    lidGroup.rotation.x = lidAngle;
    macbookGroup.add(lidGroup);

    // ==================== FLOOR ====================
    const floorGeo = new THREE.PlaneGeometry(20, 20);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      metalness: 0.1,
      roughness: 0.9,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    floor.receiveShadow = true;
    scene.add(floor);

    // Subtle reflection plane
    const reflGeo = new THREE.PlaneGeometry(4, 4);
    const reflMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      metalness: 0.9,
      roughness: 0.15,
      transparent: true,
      opacity: 0.15,
    });
    const refl = new THREE.Mesh(reflGeo, reflMat);
    refl.rotation.x = -Math.PI / 2;
    refl.position.y = 0.001;
    refl.receiveShadow = true;
    scene.add(refl);

    scene.add(macbookGroup);

    // ==================== ANIMATION TARGETS ====================
    // We need to calculate where the screen center is in world space
    // so the camera zooms exactly into it.

    // The screen center in world coords:
    // lidGroup is at (0, 0.06, -0.88) with rotation.x = lidAngle
    // screen is at (0, 0.925, 0.03) relative to lidGroup
    const screenWorldPos = new THREE.Vector3(0, 0.925, 0.03);
    lidGroup.localToWorld(screenWorldPos);

    // The screen normal direction (where camera should face from)
    const screenNormal = new THREE.Vector3(0, 0, 1);
    screenNormal.applyQuaternion(lidGroup.quaternion);

    // Camera target: very close to screen, looking at screen center
    const finalCamPos = screenWorldPos
      .clone()
      .add(screenNormal.clone().multiplyScalar(0.35));

    // ==================== GSAP ANIMATION ====================
    const tl = gsap.timeline({
      delay: 0.5,
      onComplete: () => {
        if (!cleanedUp.current) {
          cleanedUp.current = true;
          onCompleteRef.current();
        }
      },
    });

    // Phase 1: Subtle float/rotate of MacBook (0s → 1.5s)
    tl.to(
      macbookGroup.rotation,
      {
        y: 0.08,
        duration: 1.5,
        ease: "power2.inOut",
      },
      0
    );

    tl.to(
      macbookGroup.position,
      {
        y: 0.05,
        duration: 1.5,
        ease: "power2.inOut",
      },
      0
    );

    // Phase 2: Begin zoom toward screen (1.2s → 3.8s)
    tl.to(
      camera.position,
      {
        x: finalCamPos.x,
        y: finalCamPos.y,
        z: finalCamPos.z,
        duration: 2.6,
        ease: "power3.inOut",
      },
      1.2
    );

    // Gradually increase FOV for immersive feel, then reset
    tl.to(
      camera,
      {
        fov: 60,
        duration: 1.5,
        ease: "power2.in",
        onUpdate: () => camera.updateProjectionMatrix(),
      },
      1.2
    );

    tl.to(
      camera,
      {
        fov: 75,
        duration: 1.1,
        ease: "power2.out",
        onUpdate: () => camera.updateProjectionMatrix(),
      },
      2.7
    );

    // Rotate MacBook back to center during zoom
    tl.to(
      macbookGroup.rotation,
      {
        y: 0,
        duration: 2.6,
        ease: "power3.inOut",
      },
      1.2
    );

    // Phase 3: Fade to white overlay at end (3.2s → 3.8s)
    const overlay = { opacity: 0 };
    tl.to(overlay, {
      opacity: 1,
      duration: 0.6,
      ease: "power2.in",
      onUpdate: () => {
        if (container) {
          const overlayEl = container.querySelector(
            ".intro-overlay"
          ) as HTMLElement;
          if (overlayEl) {
            overlayEl.style.opacity = String(overlay.opacity);
          }
        }
      },
    }, 3.2);

    // ==================== RENDER LOOP ====================
    let frameId: number;
    const clock = new THREE.Clock();

    function animate() {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Subtle screen glow pulse
      accentLight.intensity = 0.3 + Math.sin(t * 2) * 0.05;

      // Camera always looks at screen center
      const lookTarget = screenWorldPos.clone();
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);
    }

    animate();

    // ==================== RESIZE ====================
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener("resize", handleResize);

    // ==================== CLEANUP ====================
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      tl.kill();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    const cleanup = init();
    return cleanup;
  }, [init]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999]"
      style={{ backgroundColor: "#0a0a0a" }}
    >
      {/* Overlay for smooth white fade at end of animation */}
      <div
        className="intro-overlay absolute inset-0 pointer-events-none z-10"
        style={{ backgroundColor: "#0a0a0a", opacity: 0 }}
      />
    </div>
  );
}
