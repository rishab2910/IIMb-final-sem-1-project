import * as THREE from 'three';

export interface BurgerTextureSet {
  topBunAlbedo: THREE.CanvasTexture;
  bunBump: THREE.CanvasTexture;
  bunCutAlbedo: THREE.CanvasTexture;
  pattyAlbedo: THREE.CanvasTexture;
  pattyRoughness: THREE.CanvasTexture;
  pattyBump: THREE.CanvasTexture;
  lettuceAlbedo: THREE.CanvasTexture;
  tomatoAlbedo: THREE.CanvasTexture;
  cheeseAlbedo: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas context unavailable');
  return [canvas, ctx];
}

function seededNoise(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function createBurgerTextures(maxAnisotropy: number): BurgerTextureSet {
  const allTextures: THREE.Texture[] = [];

  const register = (tex: THREE.CanvasTexture, isColor: boolean, repeat = false) => {
    tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tex.anisotropy = Math.max(1, Math.min(8, maxAnisotropy));
    if (repeat) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
    } else {
      tex.wrapS = THREE.ClampToEdgeWrapping;
      tex.wrapT = THREE.ClampToEdgeWrapping;
    }
    tex.needsUpdate = true;
    allTextures.push(tex);
    return tex;
  };

  // 1. Top & Bottom Bun Baked Crust Albedo (deep toasted golden-mahogany brioche)
  const [bunCanv, bunCtx] = makeCanvas(512);
  const bunGrad = bunCtx.createLinearGradient(0, 512, 0, 0);
  bunGrad.addColorStop(0.0, '#D99348');
  bunGrad.addColorStop(0.22, '#C86F20');
  bunGrad.addColorStop(0.5, '#AF4F12');
  bunGrad.addColorStop(0.8, '#933909');
  bunGrad.addColorStop(1.0, '#782A06');
  bunCtx.fillStyle = bunGrad;
  bunCtx.fillRect(0, 0, 512, 512);

  const rand1 = seededNoise(101);
  for (let i = 0; i < 4200; i++) {
    const x = rand1() * 512;
    const y = rand1() * 512;
    const r = 0.8 + rand1() * 2.8;
    const warm = rand1() > 0.45 ? 'rgba(95, 32, 4, 0.14)' : 'rgba(235, 168, 92, 0.08)';
    bunCtx.fillStyle = warm;
    bunCtx.beginPath();
    bunCtx.arc(x, y, r, 0, Math.PI * 2);
    bunCtx.fill();
  }
  const topBunAlbedo = register(new THREE.CanvasTexture(bunCanv), true, false);

  // 2. Bun Fine Crust Bump Map
  const [bunBumpCanv, bunBumpCtx] = makeCanvas(512);
  bunBumpCtx.fillStyle = '#808080';
  bunBumpCtx.fillRect(0, 0, 512, 512);
  const rand2 = seededNoise(202);
  for (let i = 0; i < 6000; i++) {
    const x = rand2() * 512;
    const y = rand2() * 512;
    const rad = 0.7 + rand2() * 2.2;
    const v = Math.floor(105 + rand2() * 55);
    bunBumpCtx.fillStyle = `rgb(${v},${v},${v})`;
    bunBumpCtx.beginPath();
    bunBumpCtx.arc(x, y, rad, 0, Math.PI * 2);
    bunBumpCtx.fill();
  }
  const bunBump = register(new THREE.CanvasTexture(bunBumpCanv), false, true);

  // 3. Toasted Bun Crumb Texture
  const [crumbCanv, crumbCtx] = makeCanvas(512);
  crumbCtx.fillStyle = '#D2944E';
  crumbCtx.fillRect(0, 0, 512, 512);
  const rand3 = seededNoise(303);
  for (let i = 0; i < 3600; i++) {
    const x = rand3() * 512;
    const y = rand3() * 512;
    const r = 1 + rand3() * 3.5;
    crumbCtx.fillStyle = rand3() > 0.35 ? 'rgba(128, 66, 20, 0.28)' : 'rgba(235, 194, 134, 0.22)';
    crumbCtx.beginPath();
    crumbCtx.arc(x, y, r, 0, Math.PI * 2);
    crumbCtx.fill();
  }
  const bunCutAlbedo = register(new THREE.CanvasTexture(crumbCanv), true, true);

  // 4. Seared Patty Albedo, Roughness & Bump
  const [pattyCanv, pattyCtx] = makeCanvas(512);
  const [pattyRCanv, pattyRCtx] = makeCanvas(512);
  const [pattyBCanv, pattyBCtx] = makeCanvas(512);

  pattyCtx.fillStyle = '#421B0A';
  pattyCtx.fillRect(0, 0, 512, 512);
  pattyRCtx.fillStyle = '#848484';
  pattyRCtx.fillRect(0, 0, 512, 512);
  pattyBCtx.fillStyle = '#808080';
  pattyBCtx.fillRect(0, 0, 512, 512);

  const rand4 = seededNoise(404);
  for (let i = 0; i < 7500; i++) {
    const x = rand4() * 512;
    const y = rand4() * 512;
    const r = 1.2 + rand4() * 5.2;
    const tone = rand4();
    if (tone < 0.32) {
      pattyCtx.fillStyle = 'rgba(26, 9, 3, 0.56)'; // Deep espresso Maillard char
      pattyRCtx.fillStyle = 'rgba(205, 205, 205, 0.44)';
      pattyBCtx.fillStyle = 'rgba(215, 215, 215, 0.58)';
    } else if (tone < 0.76) {
      pattyCtx.fillStyle = 'rgba(86, 36, 14, 0.48)'; // Deep seared beef
      pattyRCtx.fillStyle = 'rgba(122, 122, 122, 0.4)';
      pattyBCtx.fillStyle = 'rgba(155, 155, 155, 0.45)';
    } else {
      pattyCtx.fillStyle = 'rgba(130, 64, 28, 0.4)'; // Caramelized crust edges
      pattyRCtx.fillStyle = 'rgba(58, 58, 58, 0.52)';
      pattyBCtx.fillStyle = 'rgba(85, 85, 85, 0.45)';
    }
    pattyCtx.beginPath();
    pattyCtx.arc(x, y, r, 0, Math.PI * 2);
    pattyCtx.fill();

    pattyRCtx.beginPath();
    pattyRCtx.arc(x, y, r, 0, Math.PI * 2);
    pattyRCtx.fill();

    pattyBCtx.beginPath();
    pattyBCtx.arc(x, y, r, 0, Math.PI * 2);
    pattyBCtx.fill();
  }

  // Diagonal char grill stripes
  pattyCtx.strokeStyle = 'rgba(20, 7, 2, 0.62)';
  pattyCtx.lineWidth = 18;
  pattyBCtx.strokeStyle = 'rgba(50, 50, 50, 0.52)';
  pattyBCtx.lineWidth = 18;
  for (let k = -256; k < 768; k += 82) {
    pattyCtx.beginPath();
    pattyCtx.moveTo(k, 0);
    pattyCtx.lineTo(k + 256, 512);
    pattyCtx.stroke();

    pattyBCtx.beginPath();
    pattyBCtx.moveTo(k, 0);
    pattyBCtx.lineTo(k + 256, 512);
    pattyBCtx.stroke();
  }

  const pattyAlbedo = register(new THREE.CanvasTexture(pattyCanv), true, true);
  const pattyRoughness = register(new THREE.CanvasTexture(pattyRCanv), false, true);
  const pattyBump = register(new THREE.CanvasTexture(pattyBCanv), false, true);

  // 5. Crisp Veined Lettuce Albedo (deep rich garden green)
  const [letCanv, letCtx] = makeCanvas(512);
  const letGrad = letCtx.createRadialGradient(256, 256, 24, 256, 256, 256);
  letGrad.addColorStop(0.0, '#7AC41C');
  letGrad.addColorStop(0.45, '#468C08');
  letGrad.addColorStop(0.85, '#2C6604');
  letGrad.addColorStop(1.0, '#58A80E');
  letCtx.fillStyle = letGrad;
  letCtx.fillRect(0, 0, 512, 512);

  letCtx.strokeStyle = 'rgba(182, 232, 110, 0.42)';
  for (let v = 0; v < 24; v++) {
    const a = (v / 24) * Math.PI * 2;
    letCtx.lineWidth = 2 + (v % 3);
    letCtx.beginPath();
    letCtx.moveTo(256, 256);
    letCtx.quadraticCurveTo(
      256 + Math.cos(a + 0.15) * 140,
      256 + Math.sin(a + 0.15) * 140,
      256 + Math.cos(a) * 250,
      256 + Math.sin(a) * 250
    );
    letCtx.stroke();
  }
  const lettuceAlbedo = register(new THREE.CanvasTexture(letCanv), true, false);

  // 6. Heirloom Tomato Slice Radial Cut Albedo (deep crimson red)
  const [tomCanv, tomCtx] = makeCanvas(512);
  tomCtx.fillStyle = '#B8130C';
  tomCtx.fillRect(0, 0, 512, 512);
  const tomGrad = tomCtx.createRadialGradient(256, 256, 10, 256, 256, 250);
  tomGrad.addColorStop(0, '#E33928');
  tomGrad.addColorStop(0.28, '#CE1B12');
  tomGrad.addColorStop(0.84, '#AE110A');
  tomGrad.addColorStop(1, '#8A0B06');
  tomCtx.fillStyle = tomGrad;
  tomCtx.beginPath();
  tomCtx.arc(256, 256, 252, 0, Math.PI * 2);
  tomCtx.fill();

  // Tomato seed gel pockets + golden seeds
  const pockets = 6;
  for (let p = 0; p < pockets; p++) {
    const ang = (p / pockets) * Math.PI * 2;
    const cx = 256 + Math.cos(ang) * 124;
    const cy = 256 + Math.sin(ang) * 124;
    tomCtx.save();
    tomCtx.translate(cx, cy);
    tomCtx.rotate(ang);
    tomCtx.fillStyle = 'rgba(110, 6, 5, 0.55)';
    tomCtx.beginPath();
    tomCtx.ellipse(0, 0, 54, 34, 0, 0, Math.PI * 2);
    tomCtx.fill();

    // Little tomato seeds inside chamber
    tomCtx.fillStyle = '#E8BE5E';
    for (let s = -2; s <= 2; s++) {
      tomCtx.beginPath();
      tomCtx.ellipse(s * 14, (s % 2) * 8 - 4, 6, 3.5, 0.3 * s, 0, Math.PI * 2);
      tomCtx.fill();
    }
    tomCtx.restore();
  }
  const tomatoAlbedo = register(new THREE.CanvasTexture(tomCanv), true, false);

  // 7. Melted Cheddar Cheese Albedo (deep aged cheddar amber-gold)
  const [chzCanv, chzCtx] = makeCanvas(256);
  const chzGrad = chzCtx.createRadialGradient(128, 128, 16, 128, 128, 160);
  chzGrad.addColorStop(0, '#FFBF1A');
  chzGrad.addColorStop(0.65, '#EF9506');
  chzGrad.addColorStop(1, '#CF6E00');
  chzCtx.fillStyle = chzGrad;
  chzCtx.fillRect(0, 0, 256, 256);
  const cheeseAlbedo = register(new THREE.CanvasTexture(chzCanv), true, false);

  return {
    topBunAlbedo,
    bunBump,
    bunCutAlbedo,
    pattyAlbedo,
    pattyRoughness,
    pattyBump,
    lettuceAlbedo,
    tomatoAlbedo,
    cheeseAlbedo,
    dispose: () => {
      allTextures.forEach((t) => t.dispose());
    },
  };
}
