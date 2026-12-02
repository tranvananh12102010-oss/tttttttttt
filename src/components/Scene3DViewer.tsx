import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Eye, EyeOff, RotateCw, Compass } from 'lucide-react';
import type { Hotspot3D, Scene3DType } from '../data/hungYenData';

interface Scene3DViewerProps {
  sceneType: Scene3DType;
  hotspots: Hotspot3D[];
  title: string;
}

const _targetVec = new THREE.Vector3();
const _camVec = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

function createBrickTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#B85D43';
  ctx.fillRect(0, 0, 256, 256);

  const rows = 8;
  const cols = 4;
  const h = 256 / rows;
  const w = 256 / cols;

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : w / 2;
    for (let c = -1; c <= cols; c++) {
      const shade = ((r * 7 + c * 13) % 18) - 9;
      ctx.fillStyle = `rgb(${182 + shade}, ${88 + Math.floor(shade * 0.6)}, ${64 + Math.floor(shade * 0.4)})`;
      ctx.fillRect(c * w + offset + 2, r * h + 2, w - 4, h - 4);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAniso;
  return tex;
}

function createCeramicTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#F7F4EC';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#1E40AF';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 42);
  ctx.lineTo(256, 42);
  ctx.stroke();

  ctx.fillStyle = '#2563EB';
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.arc(i * 16 + 8, 60, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = maxAniso;
  return tex;
}

function buildVietnameseRoofTier(
  width: number,
  depth: number,
  height: number,
  roofMat: THREE.Material,
  ridgeMat: THREE.Material
): THREE.Group {
  const tier = new THREE.Group();

  const roofGeo = new THREE.ConeGeometry(Math.max(width, depth) * 0.72, height, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.scale.set(width / Math.max(width, depth), 1, depth / Math.max(width, depth));
  roof.position.y = height / 2;
  roof.castShadow = true;
  roof.receiveShadow = true;
  tier.add(roof);

  // Curved upturned corner eaves (4 corners)
  const eaveGeo = new THREE.ConeGeometry(0.18, 0.55, 6);
  const corners: [number, number][] = [
    [width * 0.48, depth * 0.48],
    [-width * 0.48, depth * 0.48],
    [width * 0.48, -depth * 0.48],
    [-width * 0.48, -depth * 0.48],
  ];
  corners.forEach(([cx, cz]) => {
    const eave = new THREE.Mesh(eaveGeo, ridgeMat);
    eave.position.set(cx, 0.14, cz);
    eave.rotation.z = cx > 0 ? -0.65 : 0.65;
    eave.rotation.x = cz > 0 ? 0.65 : -0.65;
    eave.castShadow = true;
    tier.add(eave);
  });

  // Top ridge beam & finial
  const ridge = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.34, 0.14, 0.14),
    ridgeMat
  );
  ridge.position.y = height * 0.92;
  tier.add(ridge);

  const finial = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.75 })
  );
  finial.position.y = height + 0.08;
  tier.add(finial);

  return tier;
}

function buildOrchardTree(
  withGoldenFruit: boolean,
  trunkMat: THREE.Material,
  leafMat: THREE.Material,
  fruitMat: THREE.Material
): THREE.Group {
  const tree = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 0.85, 8), trunkMat);
  trunk.position.y = 0.425;
  trunk.castShadow = true;
  tree.add(trunk);

  const canopyOffsets: [number, number, number, number][] = [
    [0, 1.15, 0, 0.56],
    [0.28, 0.96, 0.22, 0.4],
    [-0.28, 1.0, -0.2, 0.42],
  ];
  canopyOffsets.forEach(([x, y, z, r]) => {
    const foliage = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), leafMat);
    foliage.position.set(x, y, z);
    foliage.castShadow = true;
    tree.add(foliage);
  });

  if (withGoldenFruit) {
    const fruitGeo = new THREE.SphereGeometry(0.065, 8, 8);
    const fruitPositions: [number, number, number][] = [
      [0.35, 1.25, 0.28],
      [-0.32, 1.15, 0.3],
      [0.12, 1.48, -0.25],
      [-0.25, 0.92, -0.35],
      [0.42, 0.95, -0.15],
      [0.05, 1.12, 0.48],
    ];
    fruitPositions.forEach(([fx, fy, fz]) => {
      const fruit = new THREE.Mesh(fruitGeo, fruitMat);
      fruit.position.set(fx, fy, fz);
      tree.add(fruit);
    });
  }
  return tree;
}

function buildArchitecturalScene(
  type: Scene3DType,
  brickTex: THREE.CanvasTexture
): THREE.Group {
  const root = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x9ca3af, roughness: 0.88, metalness: 0.05 });
  const courtyardMat = new THREE.MeshStandardMaterial({ map: brickTex, roughness: 0.82, metalness: 0.04 });
  const woodRedMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.42, metalness: 0.1 });
  const wallCreamMat = new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.78, metalness: 0.02 });
  const tileRoofMat = new THREE.MeshStandardMaterial({ color: 0xa13d22, roughness: 0.65, metalness: 0.06 });
  const ridgeMat = new THREE.MeshStandardMaterial({ color: 0x6b2c1a, roughness: 0.55, metalness: 0.1 });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    roughness: 0.14,
    metalness: 0.15,
    transparent: true,
    opacity: 0.84,
  });
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.9, metalness: 0.02 });
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.72, metalness: 0.04 });
  const fruitMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.35, metalness: 0.08 });
  const lanternMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.9,
    roughness: 0.3,
  });

  // Base terrain plinth
  const base = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.9, 0.36, 48), stoneMat);
  base.position.y = -0.18;
  base.receiveShadow = true;
  root.add(base);

  // Brick courtyard platform
  const yard = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.12, 6.2), courtyardMat);
  yard.position.y = 0.06;
  yard.receiveShadow = true;
  root.add(yard);

  if (type === 'dinh-lang' || type === 'chua-co' || type === 'ho-den') {
    // Pond in front
    const pond = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, 0.08, 36), waterMat);
    pond.position.set(0, 0.09, 2.2);
    pond.scale.set(1.25, 1, 0.68);
    root.add(pond);

    // Stone steps
    const steps = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.24, 0.8), stoneMat);
    steps.position.set(0, 0.24, 0.55);
    steps.receiveShadow = true;
    root.add(steps);

    // Main pavilion body
    const hallBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.35, 2.5), stoneMat);
    hallBase.position.set(0, 0.3, -0.7);
    hallBase.castShadow = true;
    hallBase.receiveShadow = true;
    root.add(hallBase);

    const innerWall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.35, 1.9), wallCreamMat);
    innerWall.position.set(0, 1.15, -0.78);
    innerWall.castShadow = true;
    root.add(innerWall);

    // 6 front & back vermilion pillars
    const pillarGeo = new THREE.CylinderGeometry(0.11, 0.12, 1.45, 12);
    [-1.65, -0.55, 0.55, 1.65].forEach((px) => {
      const pFront = new THREE.Mesh(pillarGeo, woodRedMat);
      pFront.position.set(px, 1.18, 0.32);
      pFront.castShadow = true;
      root.add(pFront);
    });

    // Lower Roof Tier
    const roof1 = buildVietnameseRoofTier(4.7, 3.3, 1.05, tileRoofMat, ridgeMat);
    roof1.position.set(0, 1.85, -0.6);
    root.add(roof1);

    // Upper Roof Tier (Chồng diêm)
    const upperBox = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.52, 1.5), woodRedMat);
    upperBox.position.set(0, 2.65, -0.6);
    root.add(upperBox);

    const roof2 = buildVietnameseRoofTier(3.1, 2.2, 0.95, tileRoofMat, ridgeMat);
    roof2.position.set(0, 2.88, -0.6);
    root.add(roof2);

    // Arched bridge for Chua Co
    if (type === 'chua-co') {
      const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.18, 1.8), stoneMat);
      bridgeDeck.position.set(0, 0.34, 2.1);
      bridgeDeck.castShadow = true;
      root.add(bridgeDeck);
    }

    // Glowing lanterns
    [-1.4, 1.4].forEach((lx) => {
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), lanternMat);
      lantern.position.set(lx, 1.65, 0.55);
      root.add(lantern);
    });

    // Orchard / banyan trees
    const t1 = buildOrchardTree(type === 'ho-den', trunkMat, leafMat, fruitMat);
    t1.position.set(-2.9, 0.12, 0.6);
    t1.scale.setScalar(1.25);
    root.add(t1);

    const t2 = buildOrchardTree(true, trunkMat, leafMat, fruitMat);
    t2.position.set(2.9, 0.12, -0.8);
    root.add(t2);
  } else if (type === 'van-mieu') {
    // Van Mieu Tam Quan gate + Stele pavilions + Scholar hall
    // Tam Quan Gate in front
    const gateLeft = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.55, 0.65), tileRoofMat);
    gateLeft.position.set(-1.3, 0.9, 1.9);
    gateLeft.castShadow = true;
    root.add(gateLeft);

    const gateRight = new THREE.Mesh(new THREE.BoxGeometry(0.65, 1.55, 0.65), tileRoofMat);
    gateRight.position.set(1.3, 0.9, 1.9);
    gateRight.castShadow = true;
    root.add(gateRight);

    const gateBeam = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.45, 0.72), tileRoofMat);
    gateBeam.position.set(0, 1.85, 1.9);
    gateBeam.castShadow = true;
    root.add(gateBeam);

    const gateRoof = buildVietnameseRoofTier(3.9, 1.4, 0.85, tileRoofMat, ridgeMat);
    gateRoof.position.set(0, 2.08, 1.9);
    root.add(gateRoof);

    // Stone steles on left and right
    const steleGeo = new THREE.BoxGeometry(0.32, 0.72, 0.14);
    [-1.7, 1.7].forEach((sx) => {
      [-0.3, 0.45].forEach((sz) => {
        const stele = new THREE.Mesh(steleGeo, stoneMat);
        stele.position.set(sx, 0.56, sz);
        stele.castShadow = true;
        root.add(stele);
      });
    });

    // Main Scholar Hall
    const hall = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.25, 1.8), wallCreamMat);
    hall.position.set(0, 0.75, -1.4);
    hall.castShadow = true;
    root.add(hall);

    const hallRoof = buildVietnameseRoofTier(4.2, 2.4, 1.05, tileRoofMat, ridgeMat);
    hallRoof.position.set(0, 1.38, -1.4);
    root.add(hallRoof);

    const treeL = buildOrchardTree(false, trunkMat, leafMat, fruitMat);
    treeL.position.set(-2.7, 0.12, -1.6);
    root.add(treeL);
    const treeR = buildOrchardTree(false, trunkMat, leafMat, fruitMat);
    treeR.position.set(2.7, 0.12, -1.6);
    root.add(treeR);
  } else if (type === 'lang-co') {
    // Lang Nom: River + 9-arch stone bridge + Brick Village Gate
    const river = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.1, 2.4), waterMat);
    river.position.set(0, 0.1, 0.2);
    root.add(river);

    // Arched stone bridge segments
    for (let i = -3; i <= 3; i++) {
      const archY = 0.42 + (1 - (i * i) / 14) * 0.42;
      const slab = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.2, 0.65), stoneMat);
      slab.position.set(0, archY, i * 0.44 + 0.2);
      slab.rotation.x = -i * 0.08;
      slab.castShadow = true;
      root.add(slab);
    }

    // Brick Village Gate
    const gL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.5, 0.55), tileRoofMat);
    gL.position.set(-0.95, 0.88, -1.9);
    gL.castShadow = true;
    root.add(gL);
    const gR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.5, 0.55), tileRoofMat);
    gR.position.set(0.95, 0.88, -1.9);
    gR.castShadow = true;
    root.add(gR);
    const gTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.4, 0.6), tileRoofMat);
    gTop.position.set(0, 1.78, -1.9);
    root.add(gTop);
    const gRoof = buildVietnameseRoofTier(3.0, 1.3, 0.78, ridgeMat, tileRoofMat);
    gRoof.position.set(0, 1.98, -1.9);
    root.add(gRoof);

    const t1 = buildOrchardTree(false, trunkMat, leafMat, fruitMat);
    t1.position.set(-2.5, 0.12, -1.7);
    root.add(t1);
    const t2 = buildOrchardTree(true, trunkMat, leafMat, fruitMat);
    t2.position.set(2.5, 0.12, 1.9);
    root.add(t2);
  } else if (type === 'chua-thien-tam') {
    // Faithful 3D model of Chua Thien Tam from the 3 reference photos
    const concreteCourtyardMat = new THREE.MeshStandardMaterial({
      color: 0xd6d3ce,
      roughness: 0.88,
      metalness: 0.02,
    });
    const redStepMat = new THREE.MeshStandardMaterial({
      color: 0x992b2b,
      roughness: 0.72,
      metalness: 0.05,
    });
    const darkCrimsonMat = new THREE.MeshStandardMaterial({
      color: 0x5c1118,
      roughness: 0.52,
      metalness: 0.08,
    });
    const palePillarMat = new THREE.MeshStandardMaterial({
      color: 0xd4d4d8,
      roughness: 0.5,
      metalness: 0.05,
    });
    const greyPlasterMat = new THREE.MeshStandardMaterial({
      color: 0xb8b5ae,
      roughness: 0.84,
      metalness: 0.03,
    });
    const goldBannerMat = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      roughness: 0.38,
      metalness: 0.25,
    });
    const muralMat = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      roughness: 0.55,
      metalness: 0.04,
    });

    // Wide pale concrete courtyard over base plinth
    const concreteYard = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.14, 7.2),
      concreteCourtyardMat
    );
    concreteYard.position.set(0.4, 0.07, 0.2);
    concreteYard.receiveShadow = true;
    root.add(concreteYard);

    // 5 wide red veranda steps across the whole front
    for (let s = 0; s < 5; s++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(5.6, 0.09, 0.35 + (4 - s) * 0.24),
        redStepMat
      );
      step.position.set(-0.65, 0.14 + s * 0.09, 0.65 - s * 0.11);
      step.castShadow = true;
      step.receiveShadow = true;
      root.add(step);
    }

    // Main Tam Bao body (deep crimson inner facade + pale wing walls)
    const hallBody = new THREE.Mesh(
      new THREE.BoxGeometry(5.2, 1.55, 2.5),
      darkCrimsonMat
    );
    hallBody.position.set(-0.65, 1.32, -1.05);
    hallBody.castShadow = true;
    root.add(hallBody);

    // Cream wall wings with round crimson windows on left & right
    [-2.7, 1.4].forEach((wx) => {
      const wingPanel = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 1.45, 0.12),
        wallCreamMat
      );
      wingPanel.position.set(wx, 1.32, 0.18);
      root.add(wingPanel);

      const roundWin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.16, 24),
        darkCrimsonMat
      );
      roundWin.rotation.x = Math.PI / 2;
      roundWin.position.set(wx, 1.36, 0.2);
      root.add(roundWin);
    });

    // 6 pale grey veranda round columns supporting front roof eaves
    const colGeo = new THREE.CylinderGeometry(0.11, 0.11, 1.5, 14);
    [-2.8, -1.9, -1.0, -0.1, 0.8, 1.65].forEach((cx) => {
      const col = new THREE.Mesh(colGeo, palePillarMat);
      col.position.set(cx, 1.32, 0.35);
      col.castShadow = true;
      root.add(col);
    });

    // Bright yellow cylindrical hanging lanterns along veranda
    [-2.35, -1.45, -0.55, 0.35, 1.25].forEach((lx) => {
      const lMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.24, 12),
        lanternMat
      );
      lMesh.position.set(lx, 1.78, 0.42);
      root.add(lMesh);
    });

    // Broad single-tier pitched terracotta red roof (front slope + back slope)
    const roofWidth = 5.95;
    const frontSlope = new THREE.Mesh(
      new THREE.BoxGeometry(roofWidth, 0.12, 2.35),
      tileRoofMat
    );
    frontSlope.position.set(-0.65, 2.55, -0.35);
    frontSlope.rotation.x = 0.52;
    frontSlope.castShadow = true;
    root.add(frontSlope);

    const backSlope = new THREE.Mesh(
      new THREE.BoxGeometry(roofWidth, 0.12, 2.15),
      tileRoofMat
    );
    backSlope.position.set(-0.65, 2.6, -2.05);
    backSlope.rotation.x = -0.52;
    backSlope.castShadow = true;
    root.add(backSlope);

    // Ridge beam & Golden Dharma Wheel (Bánh xe Pháp luân) on top center
    const ridgeBeam = new THREE.Mesh(
      new THREE.BoxGeometry(roofWidth, 0.18, 0.18),
      greyPlasterMat
    );
    ridgeBeam.position.set(-0.65, 3.16, -1.24);
    root.add(ridgeBeam);

    const wheelPedestal = new THREE.Mesh(
      new THREE.BoxGeometry(0.65, 0.26, 0.16),
      goldBannerMat
    );
    wheelPedestal.position.set(-0.65, 3.35, -1.24);
    root.add(wheelPedestal);

    const dharmaWheel = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.045, 10, 24),
      goldBannerMat
    );
    dharmaWheel.position.set(-0.65, 3.66, -1.24);
    root.add(dharmaWheel);

    // Stepped gable walls (tường hồi giật cấp bậc thang) on left & right
    [-3.55, 2.25].forEach((gx) => {
      for (let stepIdx = 0; stepIdx < 4; stepIdx++) {
        const gBlock = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.45 + stepIdx * 0.35, 0.85),
          greyPlasterMat
        );
        gBlock.position.set(gx, 1.85 + stepIdx * 0.24, -1.24 + (3 - stepIdx) * 0.48);
        root.add(gBlock);
      }
      // Side landscape mural panels flanking the front veranda
      const mural = new THREE.Mesh(
        new THREE.BoxGeometry(0.12, 1.35, 0.85),
        muralMat
      );
      mural.position.set(gx > 0 ? 2.1 : -3.4, 1.35, 0.72);
      root.add(mural);
    });

    // Two tall stone pillars (cột đồng trụ) with lotus base and yellow calligraphy
    [-3.45, 2.18].forEach((px) => {
      const lotusBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.32, 0.42, 12),
        stoneMat
      );
      lotusBase.position.set(px, 0.35, 1.45);
      lotusBase.castShadow = true;
      root.add(lotusBase);

      const shaft = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 1.85, 0.34),
        stoneMat
      );
      shaft.position.set(px, 1.48, 1.45);
      shaft.castShadow = true;
      root.add(shaft);

      const panel = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 1.45, 0.36),
        goldBannerMat
      );
      panel.position.set(px, 1.48, 1.45);
      root.add(panel);

      const cap = new THREE.Mesh(
        new THREE.ConeGeometry(0.26, 0.42, 4),
        stoneMat
      );
      cap.position.set(px, 2.6, 1.45);
      cap.rotation.y = Math.PI / 4;
      root.add(cap);
    });

    // 4 Bonsai pots in front of the red steps
    [-2.4, -1.25, -0.05, 1.1].forEach((bx) => {
      const pot = new THREE.Mesh(
        new THREE.BoxGeometry(0.34, 0.28, 0.34),
        stoneMat
      );
      pot.position.set(bx, 0.28, 1.35);
      pot.castShadow = true;
      root.add(pot);

      const bonsai = buildOrchardTree(false, trunkMat, leafMat, fruitMat);
      bonsai.position.set(bx, 0.35, 1.35);
      bonsai.scale.setScalar(0.45);
      root.add(bonsai);
    });

    // Right-side grey plaster building (Nhà Tổ / Nhà khách) with arched doorway
    const sideHall = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 1.45, 2.4),
      greyPlasterMat
    );
    sideHall.position.set(3.45, 0.85, -0.5);
    sideHall.castShadow = true;
    root.add(sideHall);

    const sideRoof = buildVietnameseRoofTier(2.4, 2.7, 0.78, greyPlasterMat, stoneMat);
    sideRoof.position.set(3.45, 1.56, -0.5);
    root.add(sideRoof);

    const archDoor = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.95, 0.1),
      darkCrimsonMat
    );
    archDoor.position.set(2.95, 0.62, 0.72);
    root.add(archDoor);

    // Courtyard shade tree on the right
    const yardTree = buildOrchardTree(false, trunkMat, leafMat, fruitMat);
    yardTree.position.set(2.45, 0.14, 2.45);
    yardTree.scale.setScalar(1.3);
    root.add(yardTree);
  } else if (type === 'lang-nghe-hoan-long') {
    // Faithful 3D model of Lang nghe Hoan Long (woven bamboo fish traps & baskets on red brick yard)
    const brightBambooMat = new THREE.MeshStandardMaterial({
      color: 0xe6b86a,
      roughness: 0.68,
      metalness: 0.04,
    });
    const smokedBambooMat = new THREE.MeshStandardMaterial({
      color: 0x7c4a26,
      roughness: 0.74,
      metalness: 0.03,
    });
    const warmStrawMat = new THREE.MeshStandardMaterial({
      color: 0xf3d492,
      roughness: 0.7,
      metalness: 0.02,
    });

    // Larger traditional red brick courtyard
    const craftYard = new THREE.Mesh(
      new THREE.BoxGeometry(7.6, 0.14, 7.2),
      courtyardMat
    );
    craftYard.position.y = 0.07;
    craftYard.receiveShadow = true;
    root.add(craftYard);

    // Stone steps terrace on one side (visible in photo 1)
    for (let st = 0; st < 3; st++) {
      const step = new THREE.Mesh(
        new THREE.BoxGeometry(1.4 - st * 0.25, 0.18, 6.2),
        stoneMat
      );
      step.position.set(3.3 + st * 0.22, 0.18 + st * 0.18, -0.2);
      step.receiveShadow = true;
      root.add(step);
    }

    // Helper: spindle-shaped woven bamboo fish trap (chiếc đó / lờ tre) via LatheGeometry
    const trapPts = [
      new THREE.Vector2(0.02, -0.48),
      new THREE.Vector2(0.11, -0.24),
      new THREE.Vector2(0.16, 0.0),
      new THREE.Vector2(0.14, 0.26),
      new THREE.Vector2(0.06, 0.46),
      new THREE.Vector2(0.02, 0.5),
    ];
    const trapGeo = new THREE.LatheGeometry(trapPts, 14);

    // Build radial "flower" clusters of fish traps lying flat on the red brick courtyard
    const clusterCenters: [number, number, number][] = [
      [-1.4, 0.24, 1.3],
      [0.6, 0.24, 1.5],
      [1.4, 0.24, -0.4],
      [-0.5, 0.24, -1.6],
    ];

    clusterCenters.forEach(([cx, cy, cz], cIdx) => {
      const count = 8;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const mat =
          (i + cIdx) % 3 === 0
            ? smokedBambooMat
            : i % 2 === 0
            ? brightBambooMat
            : warmStrawMat;
        const trap = new THREE.Mesh(trapGeo, mat);
        trap.position.set(
          cx + Math.cos(angle) * 0.56,
          cy,
          cz + Math.sin(angle) * 0.56
        );
        trap.rotation.z = Math.PI / 2;
        trap.rotation.y = -angle;
        trap.castShadow = true;
        root.add(trap);
      }
    });

    // Overhead bamboo poles & hanging flower-like clusters of traps drying in the sun
    const poleGeo = new THREE.CylinderGeometry(0.05, 0.05, 6.2, 8);
    [-1.4, 1.2].forEach((pz) => {
      const pole = new THREE.Mesh(poleGeo, trunkMat);
      pole.rotation.z = Math.PI / 2;
      pole.position.set(-0.2, 2.75, pz);
      root.add(pole);
    });

    // Vertical support posts
    [
      [-3.1, -1.4],
      [2.7, -1.4],
      [-3.1, 1.2],
      [2.7, 1.2],
    ].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 2.8, 8), trunkMat);
      post.position.set(px, 1.4, pz);
      post.castShadow = true;
      root.add(post);
    });

    // Hanging radial clusters suspended under the poles
    [
      [-1.5, 2.35, -1.4],
      [0.8, 2.35, -1.4],
      [-0.3, 2.35, 1.2],
      [1.7, 2.35, 1.2],
    ].forEach(([hx, hy, hz], hIdx) => {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const trap = new THREE.Mesh(
          trapGeo,
          (i + hIdx) % 2 === 0 ? brightBambooMat : smokedBambooMat
        );
        trap.position.set(hx + Math.cos(a) * 0.25, hy - 0.18, hz + Math.sin(a) * 0.25);
        trap.rotation.z = Math.cos(a) * 0.45;
        trap.rotation.x = Math.sin(a) * 0.45;
        trap.castShadow = true;
        root.add(trap);
      }
    });

    // Conical bamboo "nơm" & stacked cylindrical open-weave baskets
    const nomGeo = new THREE.ConeGeometry(0.38, 0.68, 16, 1, true);
    [
      [-2.35, 0.48, -0.35],
      [-2.15, 0.48, 0.35],
    ].forEach(([nx, ny, nz]) => {
      const nom = new THREE.Mesh(nomGeo, smokedBambooMat);
      nom.position.set(nx, ny, nz);
      nom.castShadow = true;
      root.add(nom);
    });

    // Stacked open cylindrical baskets on the left side (as seen in photo 1 & 2)
    const basketGeo = new THREE.CylinderGeometry(0.24, 0.2, 0.42, 14);
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 2; col++) {
        const b = new THREE.Mesh(basketGeo, warmStrawMat);
        b.position.set(-2.35 + col * 0.52, 0.35 + row * 0.42, -2.05);
        b.castShadow = true;
        root.add(b);
      }
    }

    // Lush green palm/banana foliage accent at the corner
    const cornerTree = buildOrchardTree(false, trunkMat, leafMat, fruitMat);
    cornerTree.position.set(-3.1, 0.14, 2.4);
    cornerTree.scale.setScalar(0.95);
    root.add(cornerTree);
  } else {
    // lang-nghe (Hoan Long Yen My): Village gate + vibrant kumquat & longan orchard
    const gL = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.5, 0.5), tileRoofMat);
    gL.position.set(-2.1, 0.86, -1.4);
    gL.castShadow = true;
    root.add(gL);
    const gR = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.5, 0.5), tileRoofMat);
    gR.position.set(-0.6, 0.86, -1.4);
    gR.castShadow = true;
    root.add(gR);
    const gRoof = buildVietnameseRoofTier(2.4, 1.1, 0.72, tileRoofMat, ridgeMat);
    gRoof.position.set(-1.35, 1.62, -1.4);
    root.add(gRoof);

    // Rows of kumquat pots & golden fruit trees
    const potGeo = new THREE.CylinderGeometry(0.28, 0.2, 0.32, 12);
    const potPositions: [number, number][] = [
      [1.2, -1.2],
      [2.2, -1.2],
      [1.2, 0.2],
      [2.2, 0.2],
      [1.2, 1.5],
      [2.2, 1.5],
      [-0.8, 1.5],
    ];
    potPositions.forEach(([px, pz], idx) => {
      const pot = new THREE.Mesh(potGeo, ridgeMat);
      pot.position.set(px, 0.28, pz);
      pot.castShadow = true;
      root.add(pot);

      const tree = buildOrchardTree(true, trunkMat, leafMat, fruitMat);
      tree.position.set(px, 0.36, pz);
      tree.scale.setScalar(0.78 + (idx % 3) * 0.1);
      root.add(tree);
    });
  }

  return root;
}

function buildCulinaryScene(
  type: Scene3DType,
  ceramicTex: THREE.CanvasTexture
): THREE.Group {
  const root = new THREE.Group();

  const tableMat = new THREE.MeshStandardMaterial({ color: 0x5c3d28, roughness: 0.72, metalness: 0.04 });
  const ceramicMat = new THREE.MeshStandardMaterial({
    map: ceramicTex,
    roughness: 0.18,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const whitePorcelainMat = new THREE.MeshStandardMaterial({
    color: 0xfafaf9,
    roughness: 0.16,
    metalness: 0.05,
    side: THREE.DoubleSide,
  });
  const terracottaMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.78, metalness: 0.05 });
  const goldenFoodMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.42, metalness: 0.06 });
  const amberBrothMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    roughness: 0.12,
    metalness: 0.08,
    transparent: true,
    opacity: 0.85,
  });
  const herbMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.68, metalness: 0.02 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.55, metalness: 0.04 });

  // Wooden dining table plinth
  const table = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.6, 0.26, 48), tableMat);
  table.position.y = -0.13;
  table.receiveShadow = true;
  root.add(table);

  // Woven bamboo mat under dish
  const matMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(2.15, 2.15, 0.04, 36),
    new THREE.MeshStandardMaterial({ color: 0xd6b88d, roughness: 0.88 })
  );
  matMesh.position.y = 0.02;
  matMesh.receiveShadow = true;
  root.add(matMesh);

  // Wooden chopsticks beside dish
  [-0.08, 0.08].forEach((offset) => {
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.04, 2.4, 8), woodMat);
    stick.rotation.z = Math.PI / 2;
    stick.rotation.y = 0.22;
    stick.position.set(1.55, 0.08, 1.35 + offset);
    stick.castShadow = true;
    root.add(stick);
  });

  if (type === 'che-long-nhan') {
    // Lathe bowl
    const pts = [
      new THREE.Vector2(0.01, 0.05),
      new THREE.Vector2(0.65, 0.08),
      new THREE.Vector2(1.05, 0.48),
      new THREE.Vector2(1.22, 0.92),
      new THREE.Vector2(1.16, 0.94),
      new THREE.Vector2(0.95, 0.48),
      new THREE.Vector2(0.01, 0.14),
    ];
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 36), ceramicMat);
    bowl.castShadow = true;
    root.add(bowl);

    // Sweet syrup surface
    const syrup = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.0, 0.06, 32), amberBrothMat);
    syrup.position.y = 0.7;
    root.add(syrup);

    // Longan & lotus seed spheres
    const arilMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      roughness: 0.18,
      transparent: true,
      opacity: 0.88,
    });
    const lotusMat = new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.45 });
    const arilPositions: [number, number, number][] = [
      [0, 0.78, 0],
      [0.45, 0.76, 0.25],
      [-0.42, 0.75, 0.3],
      [0.28, 0.77, -0.45],
      [-0.38, 0.76, -0.32],
      [0.05, 0.76, 0.52],
    ];
    arilPositions.forEach(([x, y, z]) => {
      const aril = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), arilMat);
      aril.position.set(x, y, z);
      root.add(aril);
      const seed = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), lotusMat);
      seed.position.set(x, y + 0.05, z);
      root.add(seed);
    });

    // Fresh whole golden longans beside bowl
    [
      [-1.55, 0.22, 0.65],
      [-1.85, 0.2, 0.35],
      [-1.45, 0.2, 0.25],
    ].forEach(([lx, ly, lz]) => {
      const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 14), goldenFoodMat);
      fruit.position.set(lx, ly, lz);
      fruit.castShadow = true;
      root.add(fruit);
    });
  } else if (type === 'bun-thang') {
    const pts = [
      new THREE.Vector2(0.01, 0.05),
      new THREE.Vector2(0.75, 0.08),
      new THREE.Vector2(1.22, 0.55),
      new THREE.Vector2(1.38, 1.02),
      new THREE.Vector2(1.32, 1.04),
      new THREE.Vector2(1.12, 0.55),
      new THREE.Vector2(0.01, 0.14),
    ];
    const bowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 36), ceramicMat);
    bowl.castShadow = true;
    root.add(bowl);

    const broth = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.15, 0.08, 32), amberBrothMat);
    broth.position.y = 0.82;
    root.add(broth);

    // Vermicelli / noodles mound
    const noodleMat = new THREE.MeshStandardMaterial({ color: 0xfefce8, roughness: 0.6 });
    const noodles = new THREE.Mesh(new THREE.SphereGeometry(0.85, 18, 12), noodleMat);
    noodles.scale.set(1, 0.32, 1);
    noodles.position.y = 0.78;
    root.add(noodles);

    // Golden fried eel fillets
    for (let i = 0; i < 6; i++) {
      const piece = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.34, 6, 8), goldenFoodMat);
      piece.position.set(-0.35 + (i % 3) * 0.25, 0.94, -0.25 + Math.floor(i / 3) * 0.32);
      piece.rotation.set(Math.PI / 2, 0.4 * i, 0.2);
      piece.castShadow = true;
      root.add(piece);
    }

    // Shredded omelette / herbs
    const eggMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.5 });
    for (let i = 0; i < 5; i++) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.05, 0.08), eggMat);
      strip.position.set(0.35, 0.95, -0.28 + i * 0.14);
      strip.rotation.y = 0.3;
      root.add(strip);
    }

    [-0.45, 0.2, 0.5].forEach((hx, i) => {
      const herb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), herbMat);
      herb.position.set(hx, 0.96, 0.35 - i * 0.18);
      root.add(herb);
    });
  } else if (type === 'canh-ca-banh-day') {
    const darkGreenSoupMat = new THREE.MeshStandardMaterial({
      color: 0x1e5631,
      roughness: 0.42,
      metalness: 0.04,
    });
    const tofuMat = new THREE.MeshStandardMaterial({ color: 0xf5b041, roughness: 0.48 });
    const shrimpPasteMat = new THREE.MeshStandardMaterial({ color: 0x6b3e4e, roughness: 0.35 });
    const bananaLeafMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.52 });
    const mungBeanMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.65 });
    const basketMat = new THREE.MeshStandardMaterial({ color: 0xd9a05b, roughness: 0.78 });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, roughness: 0.2, metalness: 0.85 });

    // Foreground left: White ceramic bowl of Canh Ca Ro Dong (mustard greens + golden fried perch)
    const pts = [
      new THREE.Vector2(0.01, 0.05),
      new THREE.Vector2(0.62, 0.08),
      new THREE.Vector2(1.02, 0.48),
      new THREE.Vector2(1.18, 0.88),
      new THREE.Vector2(1.12, 0.9),
      new THREE.Vector2(0.92, 0.48),
      new THREE.Vector2(0.01, 0.14),
    ];
    const soupBowl = new THREE.Mesh(new THREE.LatheGeometry(pts, 36), whitePorcelainMat);
    soupBowl.position.set(-0.55, 0.02, 0.45);
    soupBowl.castShadow = true;
    root.add(soupBowl);

    const greenBroth = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 0.98, 0.08, 32),
      darkGreenSoupMat
    );
    greenBroth.position.set(-0.55, 0.72, 0.45);
    root.add(greenBroth);

    // Crispy golden perch fillets atop the green mustard soup
    for (let i = 0; i < 6; i++) {
      const fillet = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.34, 6, 8), goldenFoodMat);
      fillet.position.set(-0.72 + (i % 3) * 0.22, 0.8, 0.28 + Math.floor(i / 3) * 0.26);
      fillet.rotation.set(Math.PI / 2, 0.35 * i, 0.15);
      fillet.castShadow = true;
      root.add(fillet);
    }

    // Metal spoon resting in bowl
    const spoon = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.03, 0.1), metalMat);
    spoon.position.set(-1.35, 0.84, 0.45);
    spoon.rotation.z = -0.28;
    root.add(spoon);

    // Back left: White plate with golden fried tofu cubes & small shrimp paste dipping cup
    const tofuPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.82, 0.68, 0.08, 28),
      whitePorcelainMat
    );
    tofuPlate.position.set(-1.15, 0.06, -0.95);
    tofuPlate.castShadow = true;
    root.add(tofuPlate);

    [
      [-0.9, 0.2, -1.05],
      [-0.78, 0.2, -0.78],
      [-1.08, 0.2, -0.7],
      [-1.22, 0.2, -0.52],
    ].forEach(([tx, ty, tz]) => {
      const tofu = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.28), tofuMat);
      tofu.position.set(tx, ty, tz);
      tofu.rotation.y = 0.4;
      tofu.castShadow = true;
      root.add(tofu);
    });

    const mamTomCup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.18, 0.18, 20),
      whitePorcelainMat
    );
    mamTomCup.position.set(-1.45, 0.16, -1.15);
    root.add(mamTomCup);

    const mamTomFill = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.2, 0.04, 20),
      shrimpPasteMat
    );
    mamTomFill.position.set(-1.45, 0.24, -1.15);
    root.add(mamTomFill);

    // Back center: Woven basket of shredded banana blossom
    const basket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.4, 0.42, 24),
      basketMat
    );
    basket.position.set(0.15, 0.24, -1.12);
    basket.castShadow = true;
    root.add(basket);

    const blossomMound = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 14, 10),
      new THREE.MeshStandardMaterial({ color: 0xe7c5a1, roughness: 0.78 })
    );
    blossomMound.scale.set(1, 0.45, 1);
    blossomMound.position.set(0.15, 0.38, -1.12);
    root.add(blossomMound);

    // Right side: Fresh green banana leaf holding white Banh Day sticky-rice cakes + halved mung bean piece
    const leafMatMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.7, 0.03, 1.85),
      bananaLeafMat
    );
    leafMatMesh.position.set(1.35, 0.05, 0.35);
    leafMatMesh.rotation.y = 0.12;
    leafMatMesh.receiveShadow = true;
    root.add(leafMatMesh);

    [
      [1.05, 0.18, -0.08],
      [1.58, 0.18, 0.05],
      [1.32, 0.22, 0.35],
      [1.1, 0.18, 0.78],
      [1.65, 0.18, 0.65],
    ].forEach(([bx, by, bz]) => {
      const cake = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.16, 24),
        whitePorcelainMat
      );
      cake.position.set(bx, by, bz);
      cake.castShadow = true;
      root.add(cake);
    });

    // Halved Banh Day showing golden mung bean filling
    const halfShell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.26, 0.14, 18, 1, false, 0, Math.PI),
      whitePorcelainMat
    );
    halfShell.position.set(0.78, 0.16, 0.35);
    halfShell.rotation.y = Math.PI / 2;
    root.add(halfShell);

    const mungFill = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.12, 0.34),
      mungBeanMat
    );
    mungFill.position.set(0.76, 0.17, 0.35);
    root.add(mungFill);
  } else if (type === 'ga-dong-tao') {
    const blackBoxMat = new THREE.MeshStandardMaterial({
      color: 0x1c1917,
      roughness: 0.45,
      metalness: 0.15,
    });
    const goldRimMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.3,
      metalness: 0.7,
    });
    const strawMat = new THREE.MeshStandardMaterial({
      color: 0xd6b370,
      roughness: 0.9,
      metalness: 0.02,
    });
    const curedSkinMat = new THREE.MeshStandardMaterial({
      color: 0xd96b18,
      roughness: 0.34,
      metalness: 0.08,
    });
    const chiliMat = new THREE.MeshStandardMaterial({
      color: 0xb91c1c,
      roughness: 0.4,
    });

    // Sleek black gift box with golden rim & straw bed
    const boxBase = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.24, 3.1), blackBoxMat);
    boxBase.position.y = 0.14;
    boxBase.castShadow = true;
    boxBase.receiveShadow = true;
    root.add(boxBase);

    const rim = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.04, 3.16), goldRimMat);
    rim.position.y = 0.26;
    root.add(rim);

    const strawBed = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 2.9), strawMat);
    strawBed.position.y = 0.28;
    strawBed.receiveShadow = true;
    root.add(strawBed);

    // Helper to build a whole salt-cured Dong Tao chicken with giant textured legs
    const buildDongTaoChicken = (offsetX: number) => {
      const bird = new THREE.Group();

      // Plump golden body
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 18, 14), curedSkinMat);
      body.scale.set(0.95, 0.65, 1.25);
      body.position.set(0, 0.46, -0.35);
      body.castShadow = true;
      bird.add(body);

      // Curved neck & head
      const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.32, 6, 10), curedSkinMat);
      neck.rotation.z = Math.PI / 2.3;
      neck.position.set(offsetX > 0 ? -0.05 : 0.05, 0.45, -1.0);
      bird.add(neck);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), curedSkinMat);
      head.position.set(offsetX > 0 ? 0.16 : -0.16, 0.48, -1.1);
      bird.add(head);

      // Wings tucked at sides
      [-0.36, 0.36].forEach((wx) => {
        const wing = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.25, 6, 8), curedSkinMat);
        wing.rotation.x = Math.PI / 2;
        wing.position.set(wx, 0.44, -0.52);
        bird.add(wing);
      });

      // Two massive iconic Dong Tao legs & scaly thick feet!
      [-0.22, 0.22].forEach((lx) => {
        const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.4, 8, 12), curedSkinMat);
        thigh.rotation.x = Math.PI / 2;
        thigh.position.set(lx, 0.42, 0.25);
        thigh.castShadow = true;
        bird.add(thigh);

        // Signature thick knobby lower shank
        const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.45, 12), curedSkinMat);
        shank.rotation.x = Math.PI / 2;
        shank.position.set(lx, 0.4, 0.68);
        shank.castShadow = true;
        bird.add(shank);

        // Thick sculpted toes/claws
        [-0.08, 0, 0.08].forEach((tx, tIdx) => {
          const toe = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.18, 6, 8), curedSkinMat);
          toe.rotation.x = Math.PI / 2;
          toe.rotation.z = tx * 1.8;
          toe.position.set(lx + tx * 1.4, 0.38, 1.0 + (tIdx === 1 ? 0.05 : 0));
          bird.add(toe);
        });
      });

      bird.position.x = offsetX;
      return bird;
    };

    root.add(buildDongTaoChicken(-0.56));
    root.add(buildDongTaoChicken(0.56));

    // Sliced golden kumquats, lime leaves & red chilies garnish
    const kumquatMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.3 });
    [
      [-0.95, 0.35, -0.95],
      [0.95, 0.35, -0.95],
      [-0.95, 0.35, 1.15],
      [0.95, 0.35, 0.55],
      [0.0, 0.35, 0.95],
    ].forEach(([kx, ky, kz]) => {
      const kSlice = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.04, 14), kumquatMat);
      kSlice.position.set(kx, ky, kz);
      root.add(kSlice);
    });

    for (let i = 0; i < 6; i++) {
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.09), herbMat);
      leaf.position.set(Math.cos(i * 1.1) * 0.85, 0.36, Math.sin(i * 1.1) * 0.9);
      leaf.rotation.y = i;
      root.add(leaf);
    }

    [
      [-0.98, 0.35, 0.1],
      [0.15, 0.35, 0.6],
    ].forEach(([cx, cy, cz]) => {
      const chili = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.22, 4, 8), chiliMat);
      chili.rotation.x = Math.PI / 2;
      chili.rotation.z = 0.4;
      chili.position.set(cx, cy, cz);
      root.add(chili);
    });

    // Small porcelain dipping bowl beside the gift box
    const dipBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.22, 0.2, 24), whitePorcelainMat);
    dipBowl.position.set(1.78, 0.14, 0.85);
    root.add(dipBowl);
  } else if (type === 'ech-om') {
    const boardMat = new THREE.MeshStandardMaterial({ color: 0x8b5a36, roughness: 0.65, metalness: 0.04 });
    const beigeClayMat = new THREE.MeshStandardMaterial({
      color: 0xcab092,
      roughness: 0.76,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    const darkLidMat = new THREE.MeshStandardMaterial({ color: 0x2a1d19, roughness: 0.25, metalness: 0.1 });
    const trivetMat = new THREE.MeshStandardMaterial({ color: 0xb69564, roughness: 0.9, metalness: 0.02 });
    const chiliRedMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });
    const onionMat = new THREE.MeshStandardMaterial({ color: 0xfef9c3, roughness: 0.4 });
    const lemongrassMat = new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.7 });

    // Wooden serving board
    const board = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.12, 2.35), boardMat);
    board.position.set(-0.2, 0.08, 0.05);
    board.castShadow = true;
    board.receiveShadow = true;
    root.add(board);

    // Braided water-hyacinth trivet under clay pot
    const trivet = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.14, 12, 32), trivetMat);
    trivet.rotation.x = Math.PI / 2;
    trivet.position.set(0.32, 0.2, 0.1);
    trivet.castShadow = true;
    root.add(trivet);

    // Light beige ceramic clay pot (LatheGeometry)
    const pts = [
      new THREE.Vector2(0.01, 0.02),
      new THREE.Vector2(0.8, 0.04),
      new THREE.Vector2(1.18, 0.45),
      new THREE.Vector2(1.16, 0.85),
      new THREE.Vector2(1.24, 0.92),
      new THREE.Vector2(1.06, 0.88),
      new THREE.Vector2(0.95, 0.45),
      new THREE.Vector2(0.01, 0.1),
    ];
    const pot = new THREE.Mesh(new THREE.LatheGeometry(pts, 36), beigeClayMat);
    pot.position.set(0.32, 0.18, 0.1);
    pot.castShadow = true;
    root.add(pot);

    // Two side ear handles on clay pot
    [-1.18, 1.18].forEach((hx) => {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.34), beigeClayMat);
      handle.position.set(0.32 + hx, 0.96, 0.1);
      root.add(handle);
    });

    // Dark braised sauce & golden frog pieces + onion wedges + red chilies + cilantro
    const sauce = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 0.95, 0.08, 32), amberBrothMat);
    sauce.position.set(0.32, 0.78, 0.1);
    root.add(sauce);

    for (let i = 0; i < 6; i++) {
      const meat = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), goldenFoodMat);
      meat.scale.set(1.25, 0.72, 0.9);
      meat.position.set(0.32 + Math.cos(i * 1.05) * 0.46, 0.86, 0.1 + Math.sin(i * 1.05) * 0.46);
      meat.castShadow = true;
      root.add(meat);
    }

    // Onion wedges & red chili chunks
    [
      [0.12, 0.94, -0.18],
      [0.62, 0.92, 0.34],
      [-0.08, 0.92, 0.32],
    ].forEach(([ox, oy, oz]) => {
      const onion = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), onionMat);
      onion.scale.set(1.3, 0.55, 0.8);
      onion.position.set(ox, oy, oz);
      root.add(onion);
    });

    [
      [0.68, 0.94, -0.15],
      [0.18, 0.94, 0.48],
    ].forEach(([cx, cy, cz]) => {
      const chili = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.18, 8), chiliRedMat);
      chili.rotation.z = Math.PI / 2;
      chili.position.set(cx, cy, cz);
      root.add(chili);
    });

    // Cilantro garnish on top
    const cilantro = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), herbMat);
    cilantro.position.set(0.32, 1.0, 0.08);
    root.add(cilantro);

    // Dark ceramic lid resting behind on the right
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.95, 0.16, 28), darkLidMat);
    lid.position.set(1.55, 0.24, -0.95);
    lid.castShadow = true;
    root.add(lid);
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.16, 16), darkLidMat);
    knob.position.set(1.55, 0.38, -0.95);
    root.add(knob);

    // Fresh lemongrass stalks behind the board on the left
    [-0.78, -0.62].forEach((lz, i) => {
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 1.55, 10), lemongrassMat);
      stalk.rotation.z = Math.PI / 2;
      stalk.rotation.y = 0.08 * i;
      stalk.position.set(-0.75, 0.21, lz);
      stalk.castShadow = true;
      root.add(stalk);
    });

    // Small dark ceramic bowl on the left with green/red chilies & garlic cloves
    const smallBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.28, 0.24, 24), darkLidMat);
    smallBowl.position.set(-1.35, 0.24, 0.35);
    smallBowl.castShadow = true;
    root.add(smallBowl);

    const greenChili = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.2, 4, 8), herbMat);
    greenChili.rotation.z = Math.PI / 2.2;
    greenChili.position.set(-1.45, 0.36, 0.38);
    root.add(greenChili);

    const redChili = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.16, 4, 8), chiliRedMat);
    redChili.rotation.z = Math.PI / 2.4;
    redChili.position.set(-1.26, 0.37, 0.32);
    root.add(redChili);

    const garlic = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), onionMat);
    garlic.position.set(-1.33, 0.38, 0.42);
    root.add(garlic);
  } else {
    // tuong-ban: Outdoor courtyard of weathered earthenware fermentation jars + stirring spoon + dipping bowl
    const weatheredJarMat = new THREE.MeshStandardMaterial({
      color: 0x7c5a46,
      roughness: 0.85,
      metalness: 0.04,
      side: THREE.DoubleSide,
    });
    const jarRimMat = new THREE.MeshStandardMaterial({
      color: 0xb98d6b,
      roughness: 0.78,
      metalness: 0.04,
    });
    const thickTuongMat = new THREE.MeshStandardMaterial({
      color: 0xc27814,
      roughness: 0.24,
      metalness: 0.06,
    });
    const clayLidMat = new THREE.MeshStandardMaterial({
      color: 0xa45d43,
      roughness: 0.8,
      metalness: 0.04,
    });

    // Wide open foreground earthenware jar filled with golden-amber Tuong Ban
    const openJarPts = [
      new THREE.Vector2(0.01, 0.04),
      new THREE.Vector2(0.75, 0.06),
      new THREE.Vector2(1.06, 0.62),
      new THREE.Vector2(0.98, 1.18),
      new THREE.Vector2(0.84, 1.32),
      new THREE.Vector2(0.92, 1.38),
      new THREE.Vector2(0.78, 1.35),
      new THREE.Vector2(0.76, 1.15),
      new THREE.Vector2(0.01, 0.14),
    ];
    const mainJar = new THREE.Mesh(new THREE.LatheGeometry(openJarPts, 36), weatheredJarMat);
    mainJar.position.set(-0.15, 0, 0.25);
    mainJar.castShadow = true;
    root.add(mainJar);

    // Rolled lip rim
    const rimRing = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.075, 12, 36), jarRimMat);
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.set(-0.15, 1.35, 0.25);
    root.add(rimRing);

    // Rich swirling Tuong Ban surface inside the open jar
    const tuongFill = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.75, 0.08, 32), thickTuongMat);
    tuongFill.position.set(-0.15, 1.18, 0.25);
    root.add(tuongFill);

    // Porcelain stirring ladle resting inside the sauce
    const spoonHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.045, 0.95, 10),
      whitePorcelainMat
    );
    spoonHandle.position.set(-0.08, 1.48, 0.3);
    spoonHandle.rotation.z = -0.38;
    spoonHandle.rotation.x = 0.22;
    spoonHandle.castShadow = true;
    root.add(spoonHandle);

    // Background row of covered earthenware jars with terracotta lids (as in photo)
    const smallJarPts = [
      new THREE.Vector2(0.01, 0.04),
      new THREE.Vector2(0.5, 0.06),
      new THREE.Vector2(0.72, 0.52),
      new THREE.Vector2(0.66, 0.98),
      new THREE.Vector2(0.52, 1.15),
    ];
    const smallJarGeo = new THREE.LatheGeometry(smallJarPts, 24);
    const smallLidGeo = new THREE.ConeGeometry(0.58, 0.22, 24);

    [
      [-1.55, -1.05, 0.95, true],
      [-0.35, -1.45, 0.92, true],
      [0.95, -1.15, 0.96, true],
      [-1.65, 0.45, 0.9, false],
    ].forEach(([jx, jz, scale, hasLid]) => {
      const sJar = new THREE.Mesh(smallJarGeo, weatheredJarMat);
      sJar.position.set(Number(jx), 0, Number(jz));
      sJar.scale.setScalar(Number(scale));
      sJar.castShadow = true;
      root.add(sJar);

      if (hasLid) {
        const sLid = new THREE.Mesh(smallLidGeo, clayLidMat);
        sLid.position.set(Number(jx), 1.2 * Number(scale), Number(jz));
        sLid.scale.setScalar(Number(scale));
        sLid.castShadow = true;
        root.add(sLid);
      } else {
        const sFill = new THREE.Mesh(
          new THREE.CylinderGeometry(0.44 * Number(scale), 0.42 * Number(scale), 0.06, 20),
          thickTuongMat
        );
        sFill.position.set(Number(jx), 1.04 * Number(scale), Number(jz));
        root.add(sFill);
      }
    });

    // White porcelain dipping bowl in front right
    const dipPts = [
      new THREE.Vector2(0.01, 0.04),
      new THREE.Vector2(0.35, 0.06),
      new THREE.Vector2(0.58, 0.36),
      new THREE.Vector2(0.54, 0.38),
      new THREE.Vector2(0.01, 0.1),
    ];
    const dipBowl = new THREE.Mesh(new THREE.LatheGeometry(dipPts, 28), whitePorcelainMat);
    dipBowl.position.set(1.22, 0.02, 0.82);
    dipBowl.castShadow = true;
    root.add(dipBowl);

    const tuongLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.45, 0.05, 24), thickTuongMat);
    tuongLiquid.position.set(1.22, 0.32, 0.82);
    root.add(tuongLiquid);
  }

  return root;
}

export const Scene3DViewer: React.FC<Scene3DViewerProps> = ({
  sceneType,
  hotspots,
  title,
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [activeHotspotId, setActiveHotspotId] = useState<string>(hotspots[0]?.id || '');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [hudVisible, setHudVisible] = useState<boolean>(true);

  const cameraTargetRef = useRef<{
    active: boolean;
    pos: [number, number, number];
    target: [number, number, number];
  }>({
    active: false,
    pos: hotspots[0]?.cameraPosition || [6.5, 4.2, 6.5],
    target: hotspots[0]?.target || [0, 1, 0],
  });
  const autoRotateRef = useRef<boolean>(autoRotate);
  autoRotateRef.current = autoRotate;

  useEffect(() => {
    setActiveHotspotId(hotspots[0]?.id || '');
    if (hotspots[0]) {
      cameraTargetRef.current = {
        active: true,
        pos: hotspots[0].cameraPosition,
        target: hotspots[0].target,
      };
    }
  }, [sceneType, hotspots]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f0e8);
    scene.fog = new THREE.Fog(0xf4f0e8, 16, 36);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    const initialPos = hotspots[0]?.cameraPosition || [6.8, 4.4, 7.2];
    const initialTarget = hotspots[0]?.target || [0, 1.0, 0];
    camera.position.set(...initialPos);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    // Warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x94a3b8, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff3d6, 1.8);
    keyLight.position.set(7, 11, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.55);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const brickTex = createBrickTexture(maxAniso);
    const ceramicTex = createCeramicTexture(maxAniso);

    const isArchitectural = [
      'dinh-lang',
      'chua-thien-tam',
      'lang-nghe-hoan-long',
      'lang-nghe',
      'van-mieu',
      'chua-co',
      'ho-den',
      'lang-co',
    ].includes(sceneType);

    const diorama = isArchitectural
      ? buildArchitecturalScene(sceneType, brickTex)
      : buildCulinaryScene(sceneType, ceramicTex);
    scene.add(diorama);

    // Subtle soft contact grounding disc
    const shadowDisc = new THREE.Mesh(
      new THREE.CircleGeometry(isArchitectural ? 6.2 : 3.8, 36),
      new THREE.MeshBasicMaterial({
        color: 0x292524,
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      })
    );
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -0.31;
    scene.add(shadowDisc);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialTarget);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    controls.minDistance = 2.2;
    controls.maxDistance = 16;
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 1.25;

    controls.addEventListener('start', () => {
      cameraTargetRef.current.active = false;
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || !gl.fenceSync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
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

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);

      controls.autoRotate = !isSoftwareGl && autoRotateRef.current && !cameraTargetRef.current.active;

      if (cameraTargetRef.current.active) {
        _camVec.set(...cameraTargetRef.current.pos);
        _targetVec.set(...cameraTargetRef.current.target);

        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camVec.x, 5.5, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camVec.y, 5.5, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camVec.z, 5.5, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetVec.x, 5.5, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetVec.y, 5.5, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetVec.z, 5.5, delta);

        if (camera.position.distanceTo(_camVec) < 0.04 && controls.target.distanceTo(_targetVec) < 0.04) {
          cameraTargetRef.current.active = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.dispose();
      brickTex.dispose();
      ceramicTex.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
      renderer.dispose();
    };
  }, [sceneType, hotspots]);

  const handleSelectHotspot = (hotspot: Hotspot3D) => {
    setActiveHotspotId(hotspot.id);
    cameraTargetRef.current = {
      active: true,
      pos: hotspot.cameraPosition,
      target: hotspot.target,
    };
  };

  const activeHotspot = hotspots.find((h) => h.id === activeHotspotId) || hotspots[0];

  return (
    <div className="relative w-full h-[360px] sm:h-[430px] rounded-xl overflow-hidden border border-stone-200 bg-[#F4F0E8]">
      {/* Unobstructed WebGL Canvas */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Mô hình 3D tương tác của ${title}`}
      />

      {/* Minimal Top-Left Spec Label (solid rgba, no backdrop-blur) */}
      <div className="pointer-events-none absolute top-3 left-3 max-w-[85%] rounded-lg bg-[#FAF8F4]/95 px-3 py-1.5 border border-stone-200/80 shadow-sm">
        <p className="text-xs font-medium text-stone-800 flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-amber-700 shrink-0" />
          <span className="truncate">Kéo chuột hoặc chạm để xoay 360° · Cuộn để thu phóng</span>
        </p>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[94%] max-w-[680px] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setHudVisible((v) => !v)}
          className="mb-1.5 inline-flex items-center gap-1.5 rounded-t-md bg-[#FAF8F4]/95 px-3 py-1 text-xs font-medium text-stone-700 border border-stone-200 hover:bg-white transition-colors whitespace-nowrap"
        >
          {hudVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{hudVisible ? 'Ẩn bảng góc nhìn' : 'Hiện bảng góc nhìn'}</span>
        </button>

        {hudVisible && (
          <div className="w-full rounded-xl bg-[#FAF8F4]/95 border border-stone-200 p-2.5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {hotspots.map((hotspot) => {
                  const isActive = hotspot.id === activeHotspotId;
                  return (
                    <button
                      key={hotspot.id}
                      type="button"
                      onClick={() => handleSelectHotspot(hotspot)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'bg-amber-700 text-white'
                          : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                      }`}
                    >
                      {hotspot.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setAutoRotate((r) => !r)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                  autoRotate
                    ? 'bg-stone-900 text-white border-stone-900'
                    : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
                }`}
              >
                <RotateCw className="w-3.5 h-3.5" />
                <span>{autoRotate ? 'Đang xoay' : 'Tự xoay'}</span>
              </button>
            </div>

            {activeHotspot && (
              <p className="mt-2 text-xs text-stone-600 leading-relaxed">
                {activeHotspot.description}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
