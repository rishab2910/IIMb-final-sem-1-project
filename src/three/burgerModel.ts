import * as THREE from 'three';
import { BurgerTextureSet } from './burgerTextures';

export interface BurgerLayerEntry {
  key: 'bottomBun' | 'pattyLower' | 'cheeseLower' | 'pattyUpper' | 'cheeseUpper' | 'lettuce' | 'tomatoes' | 'sauces' | 'topBun';
  object: THREE.Object3D;
  restY: number;
  dropHeight: number;
  explodeOffset: number;
  startDelay: number;
  dropDuration: number;
  tiltImpulse: number;
}

export interface ProceduralBurgerRig {
  rootGroup: THREE.Group;
  layers: BurgerLayerEntry[];
  dispose: () => void;
}

function deterministicHash(x: number, y: number, z: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return n - Math.floor(n);
}

function createSeededRand(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Builds a genuine composite multi-part procedural 3D double burger (`THREE.Group`)
 * with custom LatheGeometry buns, displaced high-poly seared patties, draped melted cheddar,
 * multi-frequency ruffled lettuce leaves, sliced tomatoes, crisp pickles/red onions,
 * glossy sauce swirls, and instanced golden-angle sesame seeds.
 */
export function buildProceduralBurger(
  textures: BurgerTextureSet,
  enableShadows: boolean
): ProceduralBurgerRig {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  const applyShadowFlags = (obj: THREE.Object3D) => {
    obj.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = enableShadows;
        child.receiveShadow = enableShadows;
      }
    });
  };

  // --- Shared PBR Materials ---
  const bunOuterMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.topBunAlbedo,
      bumpMap: textures.bunBump,
      bumpScale: 0.022,
      roughness: 0.42,
      metalness: 0.0,
      clearcoat: 0.44,
      clearcoatRoughness: 0.34,
    })
  );

  const bunCrumbMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.bunCutAlbedo,
      bumpMap: textures.bunBump,
      bumpScale: 0.028,
      roughness: 0.85,
      metalness: 0.0,
    })
  );

  const pattyMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.pattyAlbedo,
      roughnessMap: textures.pattyRoughness,
      bumpMap: textures.pattyBump,
      bumpScale: 0.05,
      roughness: 0.62,
      metalness: 0.02,
      clearcoat: 0.34,
      clearcoatRoughness: 0.28,
    })
  );

  const cheeseMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.cheeseAlbedo,
      color: 0xffffff,
      roughness: 0.22,
      metalness: 0.0,
      clearcoat: 0.64,
      clearcoatRoughness: 0.14,
      side: THREE.DoubleSide,
    })
  );

  const lettuceMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.lettuceAlbedo,
      roughness: 0.34,
      metalness: 0.0,
      sheen: 0.35,
      sheenColor: new THREE.Color(0x98e050),
      sheenRoughness: 0.45,
      side: THREE.DoubleSide,
    })
  );

  const tomatoMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      map: textures.tomatoAlbedo,
      roughness: 0.14,
      metalness: 0.0,
      clearcoat: 0.88,
      clearcoatRoughness: 0.1,
    })
  );

  const tomatoSkinMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xb5110a,
      roughness: 0.2,
      clearcoat: 0.78,
      clearcoatRoughness: 0.16,
    })
  );

  const pickleMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x3b6910,
      roughness: 0.28,
      clearcoat: 0.6,
      clearcoatRoughness: 0.2,
    })
  );

  const onionMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x962054,
      roughness: 0.28,
      clearcoat: 0.55,
      clearcoatRoughness: 0.22,
    })
  );

  const ketchupMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xb8100c,
      roughness: 0.12,
      clearcoat: 0.92,
      clearcoatRoughness: 0.08,
    })
  );

  const mustardMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xd99208,
      roughness: 0.22,
      clearcoat: 0.65,
      clearcoatRoughness: 0.18,
    })
  );

  const sesameMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xf2d99e,
      roughness: 0.46,
      metalness: 0.0,
    })
  );

  const rootGroup = new THREE.Group();

  // =========================================================
  // 1. TOASTED BOTTOM BUN (Custom Lathe Profile)
  // =========================================================
  const bottomBunGroup = new THREE.Group();
  const botPoints: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(1.22, 0.01),
    new THREE.Vector2(1.44, 0.08),
    new THREE.Vector2(1.52, 0.24),
    new THREE.Vector2(1.54, 0.42),
    new THREE.Vector2(1.49, 0.52),
    new THREE.Vector2(1.45, 0.54),
  ];
  const botOuterGeo = trackGeo(new THREE.LatheGeometry(botPoints, 64));
  botOuterGeo.computeVertexNormals();
  const botOuterMesh = new THREE.Mesh(botOuterGeo, bunOuterMat);
  bottomBunGroup.add(botOuterMesh);

  const botTopDiscGeo = trackGeo(new THREE.CircleGeometry(1.45, 64));
  botTopDiscGeo.rotateX(-Math.PI / 2);
  botTopDiscGeo.translate(0, 0.54, 0);
  bottomBunGroup.add(new THREE.Mesh(botTopDiscGeo, bunCrumbMat));
  applyShadowFlags(bottomBunGroup);

  // =========================================================
  // 2. LOWER & UPPER SEARED PATTIES (Noise-displaced high-res discs)
  // =========================================================
  const buildPattyMesh = (seedOffset: number): THREE.Mesh => {
    const geo = trackGeo(new THREE.CylinderGeometry(1.54, 1.56, 0.42, 64, 10));
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      const r = Math.hypot(px, pz);
      if (r > 0.02) {
        const angle = Math.atan2(pz, px);
        const edgeFactor = Math.min(1, r / 1.54);
        const h1 = deterministicHash(Math.round(px * 7) + seedOffset, Math.round(py * 11), Math.round(pz * 7));
        const wave = Math.sin(angle * 7 + seedOffset) * 0.035 + Math.cos(angle * 13) * 0.02;
        const radialBump = (h1 - 0.5) * 0.075 * edgeFactor + wave * edgeFactor;
        const ny = py + (h1 - 0.5) * 0.045;
        // Soft round bevel at top and bottom rims
        const rimSoft = Math.abs(py) > 0.16 && r > 1.32 ? -Math.sign(py) * (r - 1.32) * 0.18 : 0;
        pos.setXYZ(
          i,
          px + (px / r) * radialBump,
          ny + rimSoft,
          pz + (pz / r) * radialBump
        );
      }
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, pattyMat);
    applyShadowFlags(m);
    return m;
  };

  const pattyLower = buildPattyMesh(11);
  const pattyUpper = buildPattyMesh(37);

  // =========================================================
  // 3. MELTED DRAPED CHEDDAR SLICES (Corner folds + organic droop)
  // =========================================================
  const buildCheeseSlice = (rotY: number, droopScale: number): THREE.Mesh => {
    const geo = trackGeo(new THREE.BoxGeometry(2.58, 0.065, 2.58, 34, 2, 34));
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      const r = Math.hypot(px, pz);
      const excess = Math.max(0, r - 1.32);
      const foldWave = Math.sin(Math.atan2(pz, px) * 4 + rotY * 2) * 0.05;
      // Droop over patty edge smoothly downward with irregular wavy tips
      const droop = -(excess * excess * 0.62 * droopScale + excess * 0.12) + foldWave * excess;
      pos.setY(i, py + droop);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    const slice = new THREE.Mesh(geo, cheeseMat);
    slice.rotation.y = rotY;
    applyShadowFlags(slice);
    return slice;
  };

  const cheeseLower = buildCheeseSlice(0.32, 1.0);
  const cheeseUpper = buildCheeseSlice(1.08, 1.15);

  // =========================================================
  // 4. RUFFLED LETTUCE LEAVES (Layered multi-frequency wavy skirts)
  // =========================================================
  const lettuceGroup = new THREE.Group();
  const buildLettuceLeaf = (outerR: number, rotY: number, phase: number): THREE.Mesh => {
    const geo = trackGeo(new THREE.CylinderGeometry(outerR, 0.72, 0.045, 96, 6, false));
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const pz = pos.getZ(i);
      const r = Math.hypot(px, pz);
      const normR = Math.min(1, r / outerR);
      const ang = Math.atan2(pz, px);
      const frill1 = Math.sin(ang * 9 + phase) * 0.11 * Math.pow(normR, 1.4);
      const frill2 = Math.cos(ang * 17 + phase * 1.7) * 0.055 * Math.pow(normR, 1.8);
      const petalOut = Math.sin(ang * 6 + phase) * 0.12 * normR;
      const radialFactor = r > 0.01 ? (r + petalOut) / r : 1;
      pos.setXYZ(i, px * radialFactor, py + frill1 + frill2, pz * radialFactor);
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    const leaf = new THREE.Mesh(geo, lettuceMat);
    leaf.rotation.y = rotY;
    return leaf;
  };

  lettuceGroup.add(buildLettuceLeaf(1.78, 0.2, 0.4));
  const topLeaf = buildLettuceLeaf(1.66, 1.6, 2.3);
  topLeaf.position.y = 0.05;
  lettuceGroup.add(topLeaf);
  applyShadowFlags(lettuceGroup);

  // =========================================================
  // 5. HEIRLOOM TOMATO SLICES + PICKLES + RED ONION RINGS
  // =========================================================
  const tomatoGroup = new THREE.Group();
  const buildTomatoSlice = (x: number, y: number, z: number, tiltX: number, tiltZ: number) => {
    const sliceGrp = new THREE.Group();
    const sideGeo = trackGeo(new THREE.CylinderGeometry(0.9, 0.9, 0.13, 44, 1, true));
    const capGeo = trackGeo(new THREE.CircleGeometry(0.9, 44));
    const topCap = new THREE.Mesh(capGeo, tomatoMat);
    topCap.rotation.x = -Math.PI / 2;
    topCap.position.y = 0.065;
    const botCap = new THREE.Mesh(capGeo, tomatoMat);
    botCap.rotation.x = Math.PI / 2;
    botCap.position.y = -0.065;
    sliceGrp.add(new THREE.Mesh(sideGeo, tomatoSkinMat), topCap, botCap);
    sliceGrp.position.set(x, y, z);
    sliceGrp.rotation.set(tiltX, 0.5, tiltZ);
    return sliceGrp;
  };

  tomatoGroup.add(buildTomatoSlice(-0.6, 0.0, 0.42, 0.05, 0.06));
  tomatoGroup.add(buildTomatoSlice(0.62, 0.04, 0.32, 0.04, -0.07));
  tomatoGroup.add(buildTomatoSlice(0.02, -0.02, -0.58, -0.05, 0.02));

  // Crisp pickle chips & red onion accents peeking out naturally
  const pickleGeo = trackGeo(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 24));
  const picklePlacements = [
    { x: 0.95, y: 0.11, z: 0.72, rz: -0.08 },
    { x: -0.92, y: 0.1, z: 0.78, rz: 0.1 },
    { x: -0.15, y: 0.12, z: 1.05, rz: 0.03 },
  ];
  picklePlacements.forEach((p) => {
    const pk = new THREE.Mesh(pickleGeo, pickleMat);
    pk.position.set(p.x, p.y, p.z);
    pk.rotation.z = p.rz;
    tomatoGroup.add(pk);
  });

  const onionGeo = trackGeo(new THREE.TorusGeometry(0.68, 0.055, 12, 36));
  const onion1 = new THREE.Mesh(onionGeo, onionMat);
  onion1.rotation.set(Math.PI / 2 - 0.06, 0, 0.08);
  onion1.position.set(0.45, 0.15, 0.45);
  const onion2 = new THREE.Mesh(onionGeo, onionMat);
  onion2.rotation.set(Math.PI / 2 + 0.05, 0, -0.06);
  onion2.position.set(-0.48, 0.14, 0.42);
  tomatoGroup.add(onion1, onion2);
  applyShadowFlags(tomatoGroup);

  // =========================================================
  // 6. GLOSSY KETCHUP & GOLDEN MUSTARD SWIRL RIBBONS
  // =========================================================
  const saucesGroup = new THREE.Group();
  const buildSauceSwirl = (radius: number, turns: number, tubeR: number, mat: THREE.Material, yOff: number) => {
    const pts: THREE.Vector3[] = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const ang = t * Math.PI * 2 * turns;
      const r = radius * (0.28 + 0.72 * t) + Math.sin(ang * 3) * 0.08;
      pts.push(new THREE.Vector3(Math.cos(ang) * r, yOff + Math.sin(i * 0.8) * 0.015, Math.sin(ang) * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    const tubeGeo = trackGeo(new THREE.TubeGeometry(curve, 64, tubeR, 10, false));
    return new THREE.Mesh(tubeGeo, mat);
  };
  saucesGroup.add(buildSauceSwirl(1.22, 1.7, 0.058, ketchupMat, 0));
  saucesGroup.add(buildSauceSwirl(1.08, 1.4, 0.048, mustardMat, 0.02));
  applyShadowFlags(saucesGroup);

  // =========================================================
  // 7. GOLDEN-BROWN TOP BUN CROWN + 120 INSTANCED SESAME SEEDS
  // =========================================================
  const topBunGroup = new THREE.Group();
  const topPoints: THREE.Vector2[] = [];
  const domeSteps = 26;
  const maxR = 1.56;
  const domeH = 0.98;
  // Build clean rounded bun silhouette from cut edge up to dome apex
  topPoints.push(new THREE.Vector2(1.48, 0.0));
  for (let i = 0; i <= domeSteps; i++) {
    const t = i / domeSteps;
    const theta = t * (Math.PI / 2);
    // Slightly squared brioche-style shoulder curve
    const r = Math.max(0, maxR * Math.pow(Math.cos(theta), 0.76));
    const y = domeH * Math.pow(Math.sin(theta), 0.82);
    topPoints.push(new THREE.Vector2(r, y));
  }
  const topDomeGeo = trackGeo(new THREE.LatheGeometry(topPoints, 64));
  topDomeGeo.computeVertexNormals();
  const topDomeMesh = new THREE.Mesh(topDomeGeo, bunOuterMat);
  topBunGroup.add(topDomeMesh);

  const topUndercutGeo = trackGeo(new THREE.CircleGeometry(1.48, 64));
  topUndercutGeo.rotateX(Math.PI / 2);
  topBunGroup.add(new THREE.Mesh(topUndercutGeo, bunCrumbMat));

  // Instanced Sesame Seeds via Golden Angle Spiral over upper crown
  const seedCount = 120;
  const seedGeo = trackGeo(new THREE.SphereGeometry(0.036, 10, 8));
  seedGeo.scale(0.85, 0.5, 1.45);
  const sesameInst = new THREE.InstancedMesh(seedGeo, sesameMat, seedCount);
  const dummy = new THREE.Object3D();
  const upVec = new THREE.Vector3(0, 1, 0);
  const normalVec = new THREE.Vector3();
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  const seedRand = createSeededRand(909);

  for (let i = 0; i < seedCount; i++) {
    const frac = (i + 0.5) / seedCount;
    // Place seeds between apex and upper 68% shoulder so none hang at the flat rim
    const theta = Math.PI * 0.5 - Math.sqrt(frac) * (Math.PI * 0.38);
    const phi = i * goldenAngle + (seedRand() - 0.5) * 0.25;

    const rRing = maxR * Math.pow(Math.cos(theta), 0.76);
    const yRing = domeH * Math.pow(Math.sin(theta), 0.82);
    const xPos = rRing * Math.cos(phi);
    const zPos = rRing * Math.sin(phi);

    // Approximate surface normal pointing outward from dome center
    normalVec.set(xPos / maxR, (yRing + 0.35) / domeH, zPos / maxR).normalize();

    dummy.position.set(xPos, yRing, zPos).addScaledVector(normalVec, 0.008);
    dummy.quaternion.setFromUnitVectors(upVec, normalVec);
    dummy.rotateY(seedRand() * Math.PI * 2);
    const sc = 0.85 + seedRand() * 0.3; // ±15% natural size variation
    dummy.scale.set(sc, sc, sc);
    dummy.updateMatrix();
    sesameInst.setMatrixAt(i, dummy.matrix);

    const tint = new THREE.Color().setHSL(0.11 + (seedRand() - 0.5) * 0.02, 0.65, 0.82 + seedRand() * 0.12);
    sesameInst.setColorAt(i, tint);
  }
  sesameInst.instanceMatrix.needsUpdate = true;
  if (sesameInst.instanceColor) sesameInst.instanceColor.needsUpdate = true;
  sesameInst.computeBoundingSphere();
  topBunGroup.add(sesameInst);
  applyShadowFlags(topBunGroup);

  // =========================================================
  // ASSEMBLE STACKED BURGER RIG (bottom-to-top Y offsets)
  // =========================================================
  const layers: BurgerLayerEntry[] = [
    { key: 'bottomBun', object: bottomBunGroup, restY: -1.16, dropHeight: 3.4, explodeOffset: -0.34, startDelay: 0.0, dropDuration: 0.34, tiltImpulse: 0.04 },
    { key: 'pattyLower', object: pattyLower, restY: -0.43, dropHeight: 3.7, explodeOffset: -0.2, startDelay: 0.07, dropDuration: 0.34, tiltImpulse: -0.05 },
    { key: 'cheeseLower', object: cheeseLower, restY: -0.21, dropHeight: 3.9, explodeOffset: -0.1, startDelay: 0.13, dropDuration: 0.32, tiltImpulse: 0.04 },
    { key: 'pattyUpper', object: pattyUpper, restY: 0.02, dropHeight: 4.1, explodeOffset: 0.0, startDelay: 0.19, dropDuration: 0.34, tiltImpulse: -0.04 },
    { key: 'cheeseUpper', object: cheeseUpper, restY: 0.25, dropHeight: 4.3, explodeOffset: 0.1, startDelay: 0.25, dropDuration: 0.32, tiltImpulse: 0.05 },
    { key: 'lettuce', object: lettuceGroup, restY: 0.44, dropHeight: 4.5, explodeOffset: 0.22, startDelay: 0.31, dropDuration: 0.34, tiltImpulse: -0.06 },
    { key: 'tomatoes', object: tomatoGroup, restY: 0.6, dropHeight: 4.7, explodeOffset: 0.34, startDelay: 0.37, dropDuration: 0.34, tiltImpulse: 0.05 },
    { key: 'sauces', object: saucesGroup, restY: 0.72, dropHeight: 4.9, explodeOffset: 0.44, startDelay: 0.42, dropDuration: 0.3, tiltImpulse: -0.03 },
    { key: 'topBun', object: topBunGroup, restY: 0.77, dropHeight: 5.2, explodeOffset: 0.6, startDelay: 0.48, dropDuration: 0.38, tiltImpulse: 0.07 },
  ];

  layers.forEach((layer) => {
    layer.object.position.y = layer.restY;
    rootGroup.add(layer.object);
  });

  // Subtle vertical centering so full burger sits balanced around y = 0
  rootGroup.position.set(0, -0.04, 0);

  return {
    rootGroup,
    layers,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
