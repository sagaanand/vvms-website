"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Compass, Sun } from "lucide-react";
import type { PlotItem } from "@/components/ProjectMasterLayout";
import { getAureonPlotPolygon } from "@/lib/aureonPlotPolygons";
import { normalizePlotStatus, STATUS_COLORS, STATUS_LABEL } from "@/lib/aureonStatus";

type CamMode = "aerial" | "arrival" | "plan" | "walk";

interface AureonThreeSceneProps {
  plots: PlotItem[];
  selectedPlot: PlotItem | null;
  onSelectPlot: (plot: PlotItem) => void;
  phaseFilter?: string;
  statusFilter?: string;
  categoryFilter?: string;
  searchQuery?: string;
  focusRequest?: { phase: string; plotNumber: string; seq: number } | null;
  showAvailabilityColors?: boolean;
  className?: string;
}

const FT = 0.3048;

function makeGrassTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3500; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.12)" : "rgba(0,35,0,0.14)";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(0.18, 0.18);
  return t;
}

function makeAsphaltTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#252b34";
    ctx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 4000; i++) {
      ctx.fillStyle = Math.random() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.15)";
      ctx.fillRect(Math.random() * 256, Math.random() * 256, 1.5, 1.5);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(0.12, 0.12);
  return t;
}

function makeGlowTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0.0, "rgba(255, 232, 160, 0.95)");
    g.addColorStop(0.3, "rgba(255, 198, 92, 0.48)");
    g.addColorStop(1.0, "rgba(255, 150, 30, 0.0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(c);
}

function makeSignTexture(text: string): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = "#c8a45d";
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 116);
    ctx.font = "bold 46px Georgia, serif";
    ctx.fillStyle = "#f7f4ec";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, 256, 54);
    ctx.font = "17px Arial, sans-serif";
    ctx.fillStyle = "#e5c176";
    ctx.fillText("GATED COMMUNITY • DTCP & RERA APPROVED", 256, 98);
  }
  return new THREE.CanvasTexture(c);
}

function getShowcaseCategoryHex(category?: string | null): number {
  const cat = (category || "").toUpperCase();
  if (cat === "LUXURY") return 0x4ca626;
  if (cat === "CLASSIC") return 0x7bc242;
  return 0x62b432;
}

export default function AureonThreeScene({
  plots,
  selectedPlot,
  onSelectPlot,
  phaseFilter = "All",
  statusFilter = "All",
  categoryFilter = "All",
  searchQuery = "",
  focusRequest = null,
  showAvailabilityColors = true,
  className = "w-full h-full",
}: AureonThreeSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [camMode, setCamMode] = useState<CamMode>("aerial");
  const [timeHour, setTimeHour] = useState<number>(17.25);
  const [sunTelemetry, setSunTelemetry] = useState<string>("SUN 14° UP");
  const [compassDeg, setCompassDeg] = useState<number>(0);
  const [hoveredInfo, setHoveredInfo] = useState<{
    plot: PlotItem;
    x: number;
    y: number;
  } | null>(null);

  // Refs synced to Three.js animation & interaction handlers
  const plotsRef = useRef(plots);
  plotsRef.current = plots;
  const selectedIdRef = useRef<string | null>(selectedPlot?.id ?? null);
  selectedIdRef.current = selectedPlot?.id ?? null;
  const onSelectPlotRef = useRef(onSelectPlot);
  onSelectPlotRef.current = onSelectPlot;
  const filtersRef = useRef({ phaseFilter, statusFilter, categoryFilter, searchQuery, showAvailabilityColors });
  filtersRef.current = { phaseFilter, statusFilter, categoryFilter, searchQuery, showAvailabilityColors };

  const sceneControlsRef = useRef<{
    applyCameraPreset: (mode: CamMode) => void;
    setTimeOfDay: (hour: number) => void;
    focusPlot: (phase: string, plotNumber: string) => void;
    syncMeshStyles: () => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.touchAction = "none";

    const disposables: { dispose: () => void }[] = [];
    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      disposables.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      disposables.push(m);
      return m;
    };
    const trackTex = <T extends THREE.Texture>(t: T): T => {
      disposables.push(t);
      return t;
    };

    const grassTex = trackTex(makeGrassTexture());
    const asphaltTex = trackTex(makeAsphaltTexture());
    const glowTex = trackTex(makeGlowTexture());
    const signTex = trackTex(makeSignTexture("AUREON BREEZE"));

    const hemi = new THREE.HemisphereLight(0x8bb4e6, 0x263820, 0.85);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xffd28a, 2.0);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -240;
    sun.shadow.camera.right = 240;
    sun.shadow.camera.top = 240;
    sun.shadow.camera.bottom = -240;
    sun.shadow.camera.near = 20;
    sun.shadow.camera.far = 700;
    sun.shadow.bias = -0.0005;
    scene.add(sun);
    scene.fog = new THREE.Fog(0x1f2d3d, 280, 820);

    function extrudePoly(
      ptsFt: [number, number][],
      heightM: number,
      color: number,
      yBase = 0,
      cast = false,
      map: THREE.Texture | null = null,
      transparent = false
    ) {
      const shape = new THREE.Shape();
      ptsFt.forEach(([x, y], i) => {
        if (i === 0) shape.moveTo(x * FT, y * FT);
        else shape.lineTo(x * FT, y * FT);
      });
      shape.closePath();
      const geo = trackGeo(new THREE.ExtrudeGeometry(shape, { depth: heightM, bevelEnabled: false }));
      geo.rotateX(-Math.PI / 2);
      const mat = trackMat(
        new THREE.MeshStandardMaterial({
          color,
          map,
          roughness: 0.85,
          metalness: 0.04,
          transparent,
        })
      );
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.y = yBase;
      mesh.castShadow = cast;
      mesh.receiveShadow = true;
      scene.add(mesh);
      return mesh;
    }

    // Ground
    const groundGeo = trackGeo(new THREE.PlaneGeometry(1800, 1800));
    groundGeo.rotateX(-Math.PI / 2);
    const groundMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x355427, map: grassTex, roughness: 0.96 })
    );
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.position.y = -0.04;
    ground.receiveShadow = true;
    scene.add(ground);

    // Sidewalks
    const sidewalks: [number, number][][] = [
      [[-350, -6], [-2, -6], [-2, 47], [-350, 47]],
      [[42, -6], [402, -6], [402, 47], [42, 47]],
      [[-350, 73], [-2, 73], [-2, 167], [-350, 167]],
      [[42, 73], [402, 73], [402, 167], [42, 167]],
      [[-335, 193], [-2, 193], [-2, 287], [-335, 287]],
      [[42, 193], [402, 193], [402, 287], [42, 287]],
      [[-355, 313], [-2, 313], [-2, 403.5], [-355, 403.5]],
      [[42, 313], [402, 313], [402, 403.5], [42, 403.5]],
      [[-190, 429.5], [-2, 429.5], [-2, 533.5], [-190, 533.5]],
      [[42, 429.5], [402, 429.5], [402, 533.5], [42, 533.5]],
      [[-190, 559.5], [-2, 559.5], [-2, 625], [-190, 625]],
      [[42, 559.5], [402, 559.5], [402, 625], [42, 625]],
    ];
    sidewalks.forEach((b) => extrudePoly(b, 0.19, 0x9b8268, 0, false));

    // Roads
    const roads: [number, number][][] = [
      [[0, -28], [40, -28], [40, 635], [0, 635]],
      [[-360, 45], [400, 45], [400, 75], [-360, 75]],
      [[-360, 165], [400, 165], [400, 195], [-360, 195]],
      [[-345, 285], [400, 285], [400, 315], [-345, 315]],
      [[-345, 401.5], [400, 401.5], [400, 431.5], [-345, 431.5]],
      [[-212.1, 531.5], [400, 531.5], [400, 561.5], [-212.1, 561.5]],
      [[-212.1, 431.5], [-188.1, 431.5], [-188.1, 605], [-212.1, 605]],
      [[396, -28], [438, -28], [398, 640], [356, 640]],
      [[-520, 640], [460, 640], [460, 695], [-520, 695]],
      [[-520, 340], [-460, 340], [-460, 695], [-520, 695]],
    ];
    roads.forEach((r) => extrudePoly(r, 0.14, 0xffffff, 0, false, asphaltTex));

    const dashGeo = trackGeo(new THREE.BoxGeometry(0.28, 0.02, 2.8));
    const dashMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xe2e8f0 }));
    for (let y = -18; y < 620; y += 18) {
      const m = new THREE.Mesh(dashGeo, dashMat);
      m.position.set(20 * FT, 0.155, -y * FT);
      scene.add(m);
    }

    // Perimeter Wall & Entrance Gate Arch
    const travertine = trackMat(new THREE.MeshStandardMaterial({ color: 0xf1ede4, roughness: 0.55 }));
    const slateMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.3 }));
    const signMat = trackMat(new THREE.MeshBasicMaterial({ map: signTex }));

    function addWall(x1: number, y1: number, x2: number, y2: number) {
      const dx = (x2 - x1) * FT;
      const dz = -(y2 - y1) * FT;
      const w = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(Math.hypot(dx, dz), 1.9, 0.35)),
        travertine
      );
      w.position.set(((x1 + x2) * 0.5) * FT, 0.95, -((y1 + y2) * 0.5) * FT);
      w.rotation.y = -Math.atan2(dz, dx);
      w.castShadow = true;
      scene.add(w);
    }
    addWall(-440, 0, -2, 0);
    addWall(42, 0, 432, 0);
    addWall(432, 0, 398, 615);
    addWall(398, 615, 42, 618);
    addWall(-188, 622, -2, 618);

    const pillarGeo = trackGeo(new THREE.BoxGeometry(3.0, 6.6, 3.0));
    [-1.5, 41.5].forEach((px) => {
      const t = new THREE.Mesh(pillarGeo, travertine);
      t.position.set(px * FT, 3.3, 2 * FT);
      t.castShadow = true;
      scene.add(t);
    });
    const canopy = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(52 * FT, 0.9, 4.2)),
      slateMat
    );
    canopy.position.set(20 * FT, 7.0, 2 * FT);
    canopy.castShadow = true;
    scene.add(canopy);
    const signBoard = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(32 * FT, 1.8, 0.25)),
      signMat
    );
    signBoard.position.set(20 * FT, 6.2, 3.5);
    scene.add(signBoard);
    const gateLight = new THREE.PointLight(0xffd27d, 24, 34);
    gateLight.position.set(20 * FT, 5.4, 4 * FT);
    scene.add(gateLight);

    // Streetlights
    const nightSprites: THREE.Object3D[] = [];
    const poleMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 }));
    const bulbMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
    const poleGeo = trackGeo(new THREE.CylinderGeometry(0.09, 0.14, 5.4, 6));
    const bulbGeo = trackGeo(new THREE.SphereGeometry(0.22, 8, 8));
    const haloMat = trackMat(
      new THREE.SpriteMaterial({
        map: glowTex,
        color: 0xffe49e,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const poolGeo = trackGeo(new THREE.PlaneGeometry(14, 14));
    const poolMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: glowTex,
        color: 0xffc86b,
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );

    function addStreetLight(xFt: number, yFt: number) {
      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.set(xFt * FT, 2.7, -yFt * FT);
      pole.castShadow = true;
      scene.add(pole);
      const bulb = new THREE.Mesh(bulbGeo, bulbMat);
      bulb.position.set(xFt * FT, 5.45, -yFt * FT);
      scene.add(bulb);
      const halo = new THREE.Sprite(haloMat);
      halo.scale.set(4.5, 4.5, 1);
      halo.position.set(xFt * FT, 5.45, -yFt * FT);
      scene.add(halo);
      const pool = new THREE.Mesh(poolGeo, poolMat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(xFt * FT, 0.27, -yFt * FT);
      scene.add(pool);
      nightSprites.push(halo, pool);
    }
    for (let y = 20; y <= 610; y += 56) {
      addStreetLight(1.2, y);
      addStreetLight(38.8, y);
    }

    // Palms & 3 Parks
    const trunkMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x5d4037, roughness: 0.9 }));
    const palmMat = trackMat(new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.75 }));
    const roofMat = trackMat(new THREE.MeshStandardMaterial({ color: 0xb55449 }));
    function addPalm(xFt: number, yFt: number, s = 1.0) {
      const g = new THREE.Group();
      const tr = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.11, 0.22, 4.2 * s, 6)),
        trunkMat
      );
      tr.position.y = 2.1 * s;
      tr.castShadow = true;
      g.add(tr);
      const frondGeo = trackGeo(new THREE.ConeGeometry(0.55, 2.2 * s, 4));
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const fr = new THREE.Mesh(frondGeo, palmMat);
        fr.position.set(Math.cos(a) * 0.9, 4.15 * s, Math.sin(a) * 0.9);
        fr.rotation.z = -Math.cos(a) * 1.15;
        fr.rotation.x = Math.sin(a) * 1.15;
        fr.castShadow = true;
        g.add(fr);
      }
      g.position.set(xFt * FT, 0.15, -yFt * FT);
      scene.add(g);
    }
    [46, 166, 286, 402, 532].forEach((ry) => {
      for (let x = -300; x <= 370; x += 64) {
        if (x < -15 || x > 55) addPalm(x, ry, 1.0);
      }
    });
    const parks: [number, number][][] = [
      [[-440, 0], [-343.25, 0], [-343.25, 165], [-375, 165]],
      [[-375, 195], [-325.9, 195], [-325.9, 285], [-348, 285]],
      [[-330, 431.5], [-212.1, 431.5], [-212.1, 600], [-255, 600]],
    ];
    parks.forEach((pk, idx) => {
      extrudePoly(pk, 0.25, 0x3b8c24, 0, false, grassTex);
      const cx = pk.reduce((s, p) => s + p[0], 0) / pk.length;
      const cy = pk.reduce((s, p) => s + p[1], 0) / pk.length;
      if (idx !== 1) {
        const b = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(3.6, 3.9, 0.4, 8)), travertine);
        b.position.set(cx * FT, 0.45, -cy * FT);
        scene.add(b);
        const r = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(4.2, 2.2, 8)), roofMat);
        r.position.set(cx * FT, 3.1, -cy * FT);
        r.castShadow = true;
        scene.add(r);
      }
      [[-15, -18], [15, 18], [-10, 22]].forEach(([dx, dy]) => addPalm(cx + dx, cy + dy, 1.15));
    });

    // Plot meshes & labels
    const labelGeo = trackGeo(new THREE.PlaneGeometry(5.2, 2.6));
    const outlineMat = trackMat(new THREE.LineBasicMaterial({ color: 0xffffff, opacity: 0.85, transparent: true }));
    function addWhiteLabel(text: string, cxFt: number, cyFt: number) {
      const cnv = document.createElement("canvas");
      cnv.width = 128;
      cnv.height = 64;
      const ctx = cnv.getContext("2d");
      if (ctx) {
        ctx.font = "bold 40px Arial";
        ctx.fillStyle = "#ffffff";
        ctx.shadowColor = "rgba(0,0,0,0.65)";
        ctx.shadowBlur = 5;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(text, 64, 32);
      }
      const tex = trackTex(new THREE.CanvasTexture(cnv));
      const mat = trackMat(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
      const m = new THREE.Mesh(labelGeo, mat);
      m.rotation.x = -Math.PI / 2;
      m.position.set(cxFt * FT, 0.28, -cyFt * FT);
      scene.add(m);
    }

    const plotMeshes: THREE.Mesh[] = [];
    const meshByKey = new Map<string, THREE.Mesh>();

    plotsRef.current.forEach((plot) => {
      const polyData = getAureonPlotPolygon(plot.phase, plot.plotNumber);
      if (!polyData || !polyData.boundaryCoordsFt.length) return;
      const coords = polyData.boundaryCoordsFt;
      const mesh = extrudePoly(coords, 0.24, 0x59a81f, 0, false, grassTex, true);
      const cx = coords.reduce((s, pt) => s + pt[0], 0) / coords.length;
      const cy = coords.reduce((s, pt) => s + pt[1], 0) / coords.length;
      mesh.userData = {
        plotId: plot.id,
        phase: plot.phase,
        plotNumber: plot.plotNumber,
        center3: new THREE.Vector3(cx * FT, 0.6, -cy * FT),
        coords,
      };
      plotMeshes.push(mesh);
      meshByKey.set(`${plot.phase}:${plot.plotNumber}`, mesh);

      const pts3 = coords.map(([x, y]) => new THREE.Vector3(x * FT, 0.255, -y * FT));
      pts3.push(pts3[0].clone());
      scene.add(new THREE.Line(trackGeo(new THREE.BufferGeometry().setFromPoints(pts3)), outlineMat));
      addWhiteLabel(plot.plotNumber, cx, cy);
    });

    // Selection highlight ring
    let highlightRing: THREE.Line | null = null;
    const highlightMat = trackMat(new THREE.LineBasicMaterial({ color: 0xf9db5c }));

    const syncMeshStyles = () => {
      const { phaseFilter: pF, statusFilter: sF, categoryFilter: cF, searchQuery: sQ, showAvailabilityColors: showAvail } =
        filtersRef.current;
      const plotLookup = new Map(plotsRef.current.map((pl) => [pl.id, pl]));
      const q = sQ.trim().toLowerCase().replace(/^#/, "");

      if (highlightRing) {
        scene.remove(highlightRing);
        highlightRing.geometry.dispose();
        highlightRing = null;
      }

      plotMeshes.forEach((mesh) => {
        const plot = plotLookup.get(mesh.userData.plotId);
        if (!plot) return;
        const st = normalizePlotStatus(plot.availability);
        const cat = (plot.category || "").toLowerCase();
        const isMatch =
          (pF === "All" || plot.phase === pF) &&
          (!showAvail || sF === "All" || st === sF) &&
          (cF === "All" || cat === cF.toLowerCase()) &&
          (!q || plot.plotNumber.toLowerCase().includes(q));

        const mat = mesh.material as THREE.MeshStandardMaterial;
        const isSelected = selectedIdRef.current === plot.id;
        const baseHex = showAvail
          ? STATUS_COLORS[st].hex3D
          : getShowcaseCategoryHex(plot.category);

        mat.color.setHex(isSelected ? 0xf9db5c : baseHex);
        mat.opacity = isMatch ? 1.0 : 0.22;
        mat.transparent = !isMatch;

        if (isSelected) {
          const coords = mesh.userData.coords as [number, number][];
          const pts3 = coords.map(([x, y]) => new THREE.Vector3(x * FT, 0.36, -y * FT));
          pts3.push(pts3[0].clone());
          highlightRing = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts3), highlightMat);
          scene.add(highlightRing);
        }
      });
    };

    // Camera & OrbitControls
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.5, 1600);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.maxPolarAngle = Math.PI * 0.48;

    let activeWalk = false;
    const applyCameraPreset = (mode: CamMode) => {
      activeWalk = mode === "walk";
      setCamMode(mode);
      const aspect = (container.clientWidth || width) / (container.clientHeight || height);
      const zm = aspect < 1 ? 1.5 : 1.0;
      if (mode === "plan") {
        camera.position.set(10 * FT, 320 * zm, -310 * FT);
        controls.target.set(10 * FT, 0, -310 * FT);
      } else if (mode === "arrival") {
        camera.position.set(-14 * zm, 12, 34 * zm);
        controls.target.set(20 * FT, 3, -45 * FT);
      } else if (mode === "walk") {
        camera.position.set(20 * FT, 1.75, 12);
        controls.target.set(20 * FT, 1.75, -15);
      } else {
        camera.position.set(-62 * zm, 140 * zm, 136 * zm);
        controls.target.set(10 * FT, 0, -295 * FT);
      }
      controls.update();
    };
    applyCameraPreset("aerial");

    const setTimeOfDay = (hour: number) => {
      setTimeHour(hour);
      const norm = (hour - 6) / 12;
      const isNight = hour >= 18.25 || hour <= 6.25;
      const elev = isNight ? 5 : Math.sin(Math.max(0, Math.min(1, norm)) * Math.PI) * 70 + 8;
      const az = (norm - 0.5) * Math.PI * 0.9;
      sun.position.set(Math.sin(az) * 200, Math.sin((elev * Math.PI) / 180) * 220, Math.cos(az) * 160);
      sun.intensity = isNight ? 0.35 : elev < 20 ? 1.7 : 2.3;
      sun.color.setHex(elev < 20 ? 0xffc67a : 0xfff6e5);
      hemi.intensity = isNight ? 0.45 : 0.95;
      const skyCol = isNight ? 0x0b1322 : elev < 22 ? 0x263549 : 0x6ea8e5;
      scene.background = new THREE.Color(skyCol);
      if (scene.fog) scene.fog.color.setHex(skyCol);
      nightSprites.forEach((s) => {
        s.visible = isNight || elev < 20;
      });
      gateLight.intensity = isNight || elev < 20 ? 28 : 4;
      setSunTelemetry(isNight ? "NIGHT • LIGHTS ON" : `SUN ${Math.round(elev)}° UP`);
    };
    setTimeOfDay(17.25);

    const focusPlot = (phase: string, plotNumber: string) => {
      const m = meshByKey.get(`${phase}:${plotNumber}`);
      if (!m) return;
      activeWalk = false;
      setCamMode("aerial");
      const c = m.userData.center3 as THREE.Vector3;
      controls.target.copy(c);
      camera.position.set(c.x - 24, 42, c.z + 42);
      controls.update();
    };

    sceneControlsRef.current = { applyCameraPreset, setTimeOfDay, focusPlot, syncMeshStyles };
    syncMeshStyles();

    // Raycasting
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredMesh: THREE.Mesh | null = null;
    let downPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(plotMeshes, false);
      if (hoveredMesh && hoveredMesh.userData.plotId !== selectedIdRef.current) {
        syncMeshStyles();
      }
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        hoveredMesh = hitMesh;
        const plot = plotsRef.current.find((pl) => pl.id === hitMesh.userData.plotId);
        if (plot) {
          if (plot.id !== selectedIdRef.current) {
            (hitMesh.material as THREE.MeshStandardMaterial).color.setHex(0xbef264);
          }
          setHoveredInfo({
            plot,
            x: Math.min(rect.width - 230, Math.max(12, e.clientX - rect.left + 14)),
            y: Math.min(rect.height - 90, Math.max(12, e.clientY - rect.top + 14)),
          });
          renderer.domElement.style.cursor = "pointer";
        }
      } else {
        hoveredMesh = null;
        setHoveredInfo(null);
        renderer.domElement.style.cursor = "grab";
      }
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 10) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(plotMeshes, false);
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        const plot = plotsRef.current.find((pl) => pl.id === hitMesh.userData.plotId);
        if (plot) onSelectPlotRef.current(plot);
      }
    };

    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    // Walk keyboard
    const keys = new Set<string>();
    const onKeyDown = (e: KeyboardEvent) => {
      keys.add(e.code);
      if (e.code === "Escape" && activeWalk) applyCameraPreset("aerial");
    };
    const onKeyUp = (e: KeyboardEvent) => keys.delete(e.code);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width || 800;
      const h = entry.contentRect.height || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (activeWalk) {
        const fwd = new THREE.Vector3();
        camera.getWorldDirection(fwd);
        fwd.y = 0;
        fwd.normalize();
        const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
        const spd = keys.has("ShiftLeft") ? 0.65 : 0.32;
        if (keys.has("KeyW") || keys.has("ArrowUp")) {
          camera.position.addScaledVector(fwd, spd);
          controls.target.addScaledVector(fwd, spd);
        }
        if (keys.has("KeyS") || keys.has("ArrowDown")) {
          camera.position.addScaledVector(fwd, -spd);
          controls.target.addScaledVector(fwd, -spd);
        }
        if (keys.has("KeyA") || keys.has("ArrowLeft")) {
          camera.position.addScaledVector(right, -spd);
          controls.target.addScaledVector(right, -spd);
        }
        if (keys.has("KeyD") || keys.has("ArrowRight")) {
          camera.position.addScaledVector(right, spd);
          controls.target.addScaledVector(right, spd);
        }
      }
      controls.update();
      const az = Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z);
      setCompassDeg(Math.round((-az * 180) / Math.PI));
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      if (highlightRing) {
        highlightRing.geometry.dispose();
      }
      controls.dispose();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      sceneControlsRef.current = null;
    };
  }, []);

  // Sync plot colors / filters / selection whenever props change
  useEffect(() => {
    sceneControlsRef.current?.syncMeshStyles();
  }, [plots, selectedPlot, phaseFilter, statusFilter, categoryFilter, searchQuery, showAvailabilityColors]);

  useEffect(() => {
    if (focusRequest) {
      sceneControlsRef.current?.focusPlot(focusRequest.phase, focusRequest.plotNumber);
    }
  }, [focusRequest]);

  const clockLabel = `${String(Math.floor(timeHour)).padStart(2, "0")}:${String(
    Math.round((timeHour - Math.floor(timeHour)) * 60)
  ).padStart(2, "0")}`;

  return (
    <div className={`relative overflow-hidden bg-[#0B0E14] select-none ${className}`}>
      <div ref={mountRef} className="w-full h-full" />

      {/* Walk Mode HUD */}
      {camMode === "walk" && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-[#141821]/90 border border-[#F9DB5C]/60 text-[11px] font-bold text-[#F9DB5C] whitespace-nowrap shadow-xl">
          WALK MODE: W/A/S/D or Arrow keys to move • Drag to look • ESC to exit
        </div>
      )}

      {/* Hover Tooltip */}
      {hoveredInfo && (
        <div
          className="absolute z-20 pointer-events-none px-3 py-2 rounded-xl bg-[#141821]/95 border border-[#F9DB5C]/60 shadow-2xl text-[11px] space-y-0.5 whitespace-nowrap"
          style={{ left: hoveredInfo.x, top: hoveredInfo.y }}
        >
          <div className="flex items-center gap-2">
            <span className="font-black text-[#F9DB5C]">Plot #{hoveredInfo.plot.plotNumber}</span>
            <span className="text-slate-400">•</span>
            <span className="text-white font-bold">{hoveredInfo.plot.areaSqFt} sq.ft</span>
            {showAvailabilityColors && (
              <span
                className={`px-1.5 py-0.5 rounded border text-[9px] font-black uppercase ${
                  STATUS_COLORS[normalizePlotStatus(hoveredInfo.plot.availability)].badge
                }`}
              >
                {STATUS_LABEL[normalizePlotStatus(hoveredInfo.plot.availability)]}
              </span>
            )}
          </div>
          <div className="text-[10px] text-slate-300">
            {hoveredInfo.plot.phase === "AUREON BREEZE EXTENSION" ? "Extension" : "Main"}
            {hoveredInfo.plot.category ? ` • ${hoveredInfo.plot.category}` : ""}
            {hoveredInfo.plot.dimensions ? ` • ${hoveredInfo.plot.dimensions}` : ""}
          </div>
        </div>
      )}

      {/* Bottom-Left Controls: Camera Presets + Sun Lighting */}
      <div className="absolute bottom-3 left-3 z-20 flex flex-col gap-2 max-w-[calc(100%-1.5rem)]">
        {/* Time-of-Day Widget */}
        <div className="hidden sm:block bg-[#141821]/90 backdrop-blur-md border border-white/15 rounded-2xl p-2.5 w-60 text-[10px] shadow-xl">
          <div className="flex items-center justify-between text-slate-300 font-black uppercase tracking-wider mb-1.5">
            <span className="inline-flex items-center gap-1 text-[#F9DB5C]">
              <Sun className="w-3 h-3" />
              LIGHT • {sunTelemetry}
            </span>
            <span className="text-white">{clockLabel}</span>
          </div>
          <div className="grid grid-cols-4 gap-1 mb-1.5">
            {[
              { label: "MORN", hr: 8.0 },
              { label: "NOON", hr: 12.5 },
              { label: "GOLD", hr: 17.25 },
              { label: "NIGHT", hr: 20.5 },
            ].map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => sceneControlsRef.current?.setTimeOfDay(p.hr)}
                className={`py-1 rounded-md font-black border transition ${
                  Math.abs(timeHour - p.hr) < 0.5
                    ? "bg-[#F9DB5C] text-[#202020] border-[#F9DB5C]"
                    : "bg-white/5 text-slate-300 border-white/10 hover:bg-white/15"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <input
            type="range"
            min={6}
            max={22.5}
            step={0.25}
            value={timeHour}
            onChange={(e) => sceneControlsRef.current?.setTimeOfDay(parseFloat(e.target.value))}
            aria-label="Time of day sunlight angle"
            className="w-full accent-[#F9DB5C] h-1 bg-white/15 rounded-lg cursor-pointer"
          />
        </div>

        {/* Camera Presets + Compass */}
        <div className="flex items-center gap-1.5 bg-[#141821]/90 backdrop-blur-md border border-white/15 rounded-full p-1 shadow-xl w-fit">
          <button
            type="button"
            onClick={() => sceneControlsRef.current?.applyCameraPreset("aerial")}
            title="Reset north-up aerial view"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#F9DB5C]"
            aria-label="Compass reset view"
          >
            <Compass
              className="w-4 h-4 transition-transform"
              style={{ transform: `rotate(${compassDeg}deg)` }}
            />
          </button>
          {(["aerial", "arrival", "plan", "walk"] as CamMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => sceneControlsRef.current?.applyCameraPreset(mode)}
              className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition ${
                camMode === mode
                  ? "bg-[#F9DB5C] text-[#202020]"
                  : "text-slate-300 hover:text-white hover:bg-white/10"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
