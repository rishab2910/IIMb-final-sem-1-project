import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BRAND_IMAGES } from '../data/assets';
import { createBurgerTextures } from '../three/burgerTextures';
import { buildProceduralBurger } from '../three/burgerModel';

interface HeroBurger3DProps {
  ready: boolean;
}

// Reusable module-scope math helpers (zero GC inside animation loop)
const _pointerTarget = { x: 0, y: 0 };

function easeOutCubic(t: number): number {
  const inv = 1 - t;
  return 1 - inv * inv * inv;
}

export function HeroBurger3D({ ready }: HeroBurger3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const readyRef = useRef(ready);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    readyRef.current = ready;
  }, [ready]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Detect software WebGL cleanly from GPU renderer string
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const rect = container.getBoundingClientRect();
    const initW = Math.max(1, Math.floor(rect.width || 600));
    const initH = Math.max(1, Math.floor(rect.height || 600));

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.98;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(initW, initH);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'pan-y';

    container.appendChild(renderer.domElement);

    // 2. Scene & Perspective Camera (slightly pulled back so burger stays compact & unclipped)
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, initW / initH, 0.1, 40);
    camera.position.set(0, 0.65, 7.55);
    camera.lookAt(0, 0.18, 0);

    // 3. Studio Environment Reflections (kept restrained so grey reflections never wash out color)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmrem.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.52;
    roomEnv.dispose();
    pmrem.dispose();

    // 4. Moody High-Contrast Studio Lighting Rig (rich deep colors on #0b0b0b)
    const hemiLight = new THREE.HemisphereLight(0xfff3de, 0x6e4326, 0.78);
    scene.add(hemiLight);

    const ambientLight = new THREE.AmbientLight(0xfff2dc, 0.18);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff0d4, 2.2);
    keyLight.position.set(4.5, 6.8, 5.4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.width = 1024;
      keyLight.shadow.mapSize.height = 1024;
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      const d = 3.2;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffeacc, 0.72);
    fillLight.position.set(-4.8, 2.2, 4.2);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xffb866, 1.45);
    rimLight.position.set(-3.8, 4.0, -5.2);
    scene.add(rimLight);

    // 5. Build Multi-Part Procedural 3D Burger
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const textures = createBurgerTextures(maxAniso);
    const burgerRig = buildProceduralBurger(textures, !isSoftwareGl);

    // Pivot container for combined float, drag, parallax, and entry spin
    const burgerPivot = new THREE.Group();
    burgerPivot.add(burgerRig.rootGroup);
    scene.add(burgerPivot);

    // Pre-warm GPU shader compilation on real GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // 6. Interaction State (Pointer Parallax + Drag Spin + Scroll Depth)
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragYaw = 0;
    let dragPitch = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      _pointerTarget.x = nx;
      _pointerTarget.y = ny;

      if (isDragging && !prefersReduced) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        targetYaw = THREE.MathUtils.clamp(targetYaw + dx * 0.0085, -1.6, 1.6);
        targetPitch = THREE.MathUtils.clamp(targetPitch + dy * 0.0055, -0.45, 0.55);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerUp = () => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';
    };

    const onScroll = () => {
      const vh = Math.max(1, window.innerHeight);
      scrollProgress = THREE.MathUtils.clamp(window.scrollY / (vh * 0.9), 0, 1);
    };

    const onResize = () => {
      const b = container.getBoundingClientRect();
      const w = Math.max(1, Math.floor(b.width));
      const h = Math.max(1, Math.floor(b.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    renderer.domElement.style.cursor = prefersReduced ? 'default' : 'grab';
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();

    // 7. Animation State (Intro Drop-In Assembly -> Hero Float / Parallax)
    let assemblyElapsed = 0;
    let assemblyStarted = false;
    let floatElapsed = 0;
    let lastTime = performance.now();
    let frameId = 0;
    let disposed = false;

    const totalAssemblyTime = 0.92;

    if (prefersReduced) {
      burgerPivot.scale.set(1, 1, 1);
      burgerPivot.rotation.set(0.14, 0.24, -0.02);
    } else {
      burgerPivot.scale.set(0.68, 0.68, 0.68);
      burgerPivot.rotation.set(0.08, -0.36, 0.03);
      burgerRig.layers.forEach((layer) => {
        layer.object.position.y = layer.restY + layer.dropHeight;
        layer.object.scale.set(0.88, 0.88, 0.88);
      });
    }

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!prefersReduced) {
        if (readyRef.current && !assemblyStarted) {
          assemblyStarted = true;
          assemblyElapsed = 0;
        }

        if (assemblyStarted && assemblyElapsed < totalAssemblyTime) {
          assemblyElapsed += dt;
          const heroT = THREE.MathUtils.clamp(assemblyElapsed / totalAssemblyTime, 0, 1);
          const easedHero = easeOutCubic(heroT);
          const heroScale = THREE.MathUtils.lerp(0.68, 1.0, easedHero);
          burgerPivot.scale.setScalar(heroScale);

          burgerRig.layers.forEach((layer) => {
            const localT = THREE.MathUtils.clamp(
              (assemblyElapsed - layer.startDelay) / layer.dropDuration,
              0,
              1
            );
            if (localT <= 0) {
              layer.object.position.y = layer.restY + layer.dropHeight;
              layer.object.scale.set(0.85, 0.85, 0.85);
            } else if (localT < 0.72) {
              // Free-fall accelerate down onto stack
              const fallFrac = localT / 0.72;
              const fallCurve = fallFrac * fallFrac;
              layer.object.position.y = THREE.MathUtils.lerp(
                layer.restY + layer.dropHeight,
                layer.restY,
                fallCurve
              );
              layer.object.scale.set(0.95, 1.08, 0.95);
              layer.object.rotation.z = layer.tiltImpulse * (1 - fallFrac);
            } else {
              // Subtle squash-and-rebound impact settle
              const bounceFrac = (localT - 0.72) / 0.28;
              const dampWave = Math.sin(bounceFrac * Math.PI * 1.5) * Math.exp(-bounceFrac * 3.2);
              const squashY = 1 - Math.max(0, dampWave) * 0.14;
              const spreadXZ = 1 + Math.max(0, dampWave) * 0.08;
              layer.object.position.y = layer.restY + Math.max(0, -dampWave) * 0.08;
              layer.object.scale.set(spreadXZ, squashY, spreadXZ);
              layer.object.rotation.z = layer.tiltImpulse * dampWave * 0.4;
            }
          });
        } else if (assemblyStarted) {
          // Ensure exact rest scale post-assembly & apply gentle scroll explode
          const explodeAmt = scrollProgress * 0.28;
          burgerRig.layers.forEach((layer) => {
            layer.object.scale.x = THREE.MathUtils.damp(layer.object.scale.x, 1, 10, dt);
            layer.object.scale.y = THREE.MathUtils.damp(layer.object.scale.y, 1, 10, dt);
            layer.object.scale.z = THREE.MathUtils.damp(layer.object.scale.z, 1, 10, dt);
            layer.object.rotation.z = THREE.MathUtils.damp(layer.object.rotation.z, 0, 8, dt);
            const targetY = layer.restY + layer.explodeOffset * explodeAmt;
            layer.object.position.y = THREE.MathUtils.damp(layer.object.position.y, targetY, 8, dt);
          });
        }

        // Continuous subtle hero float & pointer parallax
        floatElapsed += dt;
        const floatY = Math.sin(floatElapsed * 1.45) * 0.085;
        const idleYaw = Math.sin(floatElapsed * 0.65) * 0.11;
        const idleRoll = Math.cos(floatElapsed * 0.85) * 0.032;

        if (!isDragging) {
          targetYaw = THREE.MathUtils.damp(targetYaw, 0, 2.2, dt);
          targetPitch = THREE.MathUtils.damp(targetPitch, 0, 2.2, dt);
        }
        dragYaw = THREE.MathUtils.damp(dragYaw, targetYaw, 8, dt);
        dragPitch = THREE.MathUtils.damp(dragPitch, targetPitch, 8, dt);

        const parallaxYaw = _pointerTarget.x * 0.24;
        const parallaxPitch = _pointerTarget.y * 0.12;

        const basePitch = 0.14 + scrollProgress * 0.16;
        const baseYaw = 0.22;

        burgerPivot.position.y = THREE.MathUtils.damp(burgerPivot.position.y, floatY, 6, dt);
        burgerPivot.rotation.y = THREE.MathUtils.damp(
          burgerPivot.rotation.y,
          baseYaw + idleYaw + parallaxYaw + dragYaw,
          6,
          dt
        );
        burgerPivot.rotation.x = THREE.MathUtils.damp(
          burgerPivot.rotation.x,
          basePitch + parallaxPitch + dragPitch,
          6,
          dt
        );
        burgerPivot.rotation.z = THREE.MathUtils.damp(burgerPivot.rotation.z, idleRoll, 5, dt);

        // Restrained scroll-linked camera elevation to showcase ingredient depth
        const targetCamY = 0.65 + scrollProgress * 0.64 + _pointerTarget.y * -0.14;
        const targetCamX = _pointerTarget.x * -0.2;
        const targetCamZ = 7.55 - scrollProgress * 0.65;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX, 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 5, dt);
        camera.lookAt(0, 0.18 - scrollProgress * 0.08, 0);
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      burgerRig.dispose();
      textures.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <img
          src={BRAND_IMAGES.heroBurger}
          alt="Burger Hood grilled burger with hot cheese pour"
          className="h-full w-full object-contain rounded-[1.5vw]"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="w-full h-full select-none"
      aria-label="Interactive 3D Burger Hood burger"
    />
  );
}
