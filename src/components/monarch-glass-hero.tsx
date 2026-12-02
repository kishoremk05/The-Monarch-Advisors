import { Link, useNavigate } from "@tanstack/react-router";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import {
  BASE_POINTS,
  CELLS,
  DRIFT_AXES,
  SLIVER_FRACTIONS,
  buildPrintGeometry,
  buildShardGeometry,
  computeHomographyMatrix3d,
  polygonCentroid,
  type Pt2,
} from "@/components/glass-hero-geometry";
import { useTheme } from "@/components/theme-provider";

const FIVE_PILLARS = [
  {
    term: "Conviction",
    desc: "Cutting through ambiguity to define where to compete, where to exit, and which bets merit full leadership backing.",
  },
  {
    term: "Capital",
    desc: "Disciplined M&A, commercial diligence, and portfolio allocation engineered for durable enterprise value.",
  },
  {
    term: "Alignment",
    desc: "Bringing founders, boards, and operating executives onto a single, unvarnished strategic thesis.",
  },
  {
    term: "Velocity",
    desc: "Translating boardroom decisions into 90-day operating cadences without traditional consulting drag.",
  },
  {
    term: "Governance",
    desc: "Independent, confidential counsel for CEOs and chairs navigating succession, transactions, and inflection points.",
  },
] as const;

type PieceState = {
  id: string;
  isNav: boolean;
  mesh: THREE.Mesh;
  printMesh: THREE.Mesh | null;
  basePos: THREE.Vector3;
  zSpring: number;
  zVel: number;
  rotXSpring: number;
  rotYSpring: number;
  rotXVel: number;
  rotYVel: number;
  // Shatter/fly kinematics
  shatterDelay: number;
  flyVel: THREE.Vector3;
  tumbleAxis: THREE.Vector3;
  tumbleAngle: number;
};

function drawPanelCanvas(
  canvas: HTMLCanvasElement,
  panelW: number,
  panelH: number,
  S: number,
  dpr: number,
  isDark: boolean,
) {
  const cw = Math.max(1, Math.round(panelW * dpr));
  const ch = Math.max(1, Math.round(panelH * dpr));
  if (canvas.width !== cw || canvas.height !== ch) {
    canvas.width = cw;
    canvas.height = ch;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, panelW, panelH);

  const padX = Math.max(24, 74 * S);
  const eyebrowY = panelH * 0.135;

  // Subtle gold hairline grid accent
  ctx.strokeStyle = isDark ? "rgba(223, 186, 89, 0.08)" : "rgba(28, 25, 21, 0.07)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padX, eyebrowY + 26 * S);
  ctx.lineTo(panelW - padX, eyebrowY + 26 * S);
  ctx.stroke();

  // Eyebrow
  ctx.font = `500 ${Math.max(9, 11 * S)}px "JetBrains Mono", monospace`;
  ctx.fillStyle = isDark ? "rgba(223, 186, 89, 0.62)" : "rgba(28, 25, 21, 0.55)";
  const eyebrow = "INDEPENDENT STRATEGY STUDIO";
  let cursorX = padX;
  for (const chChar of eyebrow) {
    ctx.fillText(chChar, cursorX, eyebrowY);
    cursorX += ctx.measureText(chChar).width + Math.max(1.5, 2.2 * S);
  }

  // Headline: "Designed / in conviction."
  const headSize = Math.max(30, Math.min(panelW * 0.078, panelH * 0.2));
  ctx.font = `600 ${headSize}px "Space Grotesk", sans-serif`;
  const grad = ctx.createLinearGradient(0, panelH * 0.24, 0, panelH * 0.62);
  if (isDark) {
    grad.addColorStop(0, "#f5df9c");
    grad.addColorStop(1, "#c89b32");
  } else {
    grad.addColorStop(0, "#1c1915");
    grad.addColorStop(1, "#5c4a24");
  }
  ctx.fillStyle = grad;

  const lineH = headSize * 0.97;
  const headY1 = panelH * 0.34;
  ctx.fillText("The Monarch", padX, headY1);
  ctx.fillText("Advisors.", padX, headY1 + lineH);

  // Two-line sub
  const subSize = Math.max(12, 19 * S);
  ctx.font = `400 ${subSize}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillStyle = isDark ? "rgba(226, 214, 182, 0.72)" : "rgba(28, 25, 21, 0.68)";
  const subY = headY1 + lineH * 1.48;
  ctx.fillText("Conviction-led counsel for growth, M&A, and executive", padX, subY);
  ctx.fillText(
    "transformation. Sharp clarity when the stakes are highest.",
    padX,
    subY + subSize * 1.48,
  );

  // CTA Pill: "Explore mandates"
  const pillW = Math.max(118, 152 * S);
  const pillH = Math.max(32, 42 * S);
  const pillY = subY + subSize * 2.5;
  ctx.fillStyle = isDark ? "#DFBA59" : "#1c1915";
  ctx.beginPath();
  ctx.roundRect(padX, pillY, pillW, pillH, 6);
  ctx.fill();

  ctx.font = `600 ${Math.max(11, 13.5 * S)}px "Plus Jakarta Sans", sans-serif`;
  ctx.fillStyle = isDark ? "#09090b" : "#faf7f0";
  ctx.textBaseline = "middle";
  ctx.fillText("Explore mandates", padX + 18 * S, pillY + pillH / 2);

  // Secondary link: "Our thesis →"
  ctx.fillStyle = isDark ? "rgba(240, 215, 140, 0.9)" : "rgba(28, 25, 21, 0.88)";
  ctx.fillText("Our thesis →", padX + pillW + 24 * S, pillY + pillH / 2);
  ctx.textBaseline = "alphabetic";

  // Bottom bar
  const footY = panelH - Math.max(18, 28 * S);
  ctx.font = `400 ${Math.max(9, 11 * S)}px "JetBrains Mono", monospace`;
  ctx.fillStyle = isDark ? "rgba(223, 186, 89, 0.44)" : "rgba(28, 25, 21, 0.45)";
  ctx.fillText("© The Monarch Advisors", padX, footY);
  const rightTag = "NY · LDN · SGP";
  const rightW = ctx.measureText(rightTag).width;
  ctx.fillText(rightTag, panelW - padX - rightW, footY);

  ctx.restore();
}

function drawNavCanvas(
  canvas: HTMLCanvasElement,
  navW: number,
  navH: number,
  S: number,
  dpr: number,
  isDark: boolean,
) {
  const cw = Math.max(1, Math.round(navW * dpr));
  const ch = Math.max(1, Math.round(navH * dpr));
  if (canvas.width !== cw || canvas.height !== ch) {
    canvas.width = cw;
    canvas.height = ch;
  }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.save();
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, navW, navH);

  const padX = Math.max(18, 36 * S);
  const cy = navH / 2;

  // Square gold mark
  const markSize = Math.max(14, 18 * S);
  ctx.fillStyle = isDark ? "#DFBA59" : "#1c1915";
  ctx.beginPath();
  ctx.roundRect(padX, cy - markSize / 2, markSize, markSize, 4);
  ctx.fill();

  // Brand name
  ctx.font = `600 ${Math.max(13, 17 * S)}px "Space Grotesk", sans-serif`;
  ctx.fillStyle = isDark ? "#f0d78c" : "#1c1915";
  ctx.textBaseline = "middle";
  ctx.fillText("The Monarch Advisors", padX + markSize + 12 * S, cy);

  ctx.restore();
}

export function MonarchGlassHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const domOverlayRef = useRef<HTMLDivElement>(null);
  const navOverlayRef = useRef<HTMLDivElement>(null);
  const sliverBtnRef = useRef<HTMLButtonElement>(null);

  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const isDarkRef = useRef(isDark);
  isDarkRef.current = isDark;

  const reduceMotion = useReducedMotion();
  const navigate = useNavigate();

  const [viewMode, setViewMode] = useState<"hero" | "thesis">("hero");
  const [webglReady, setWebglReady] = useState(true);
  const [hoveredCta, setHoveredCta] = useState(false);

  const shatterTriggerRef = useRef<((toThesis: boolean) => void) | null>(null);
  const themeRefreshRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRefreshRef.current?.();
  }, [isDark]);

  useEffect(() => {
    if (reduceMotion) {
      setWebglReady(false);
      return;
    }

    const host = canvasHostRef.current;
    const container = containerRef.current;
    if (!host || !container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(isDarkRef.current ? 0x050507 : 0xf2efe8);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.42;

    const keyLight = new THREE.DirectionalLight(0xffe8b5, 2.2);
    keyLight.position.set(-700, 900, 1100);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd4af37, 1.1);
    rimLight.position.set(800, -500, 600);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(30, 1, 10, 8000);

    // Cursor glow shader uniform
    const glowUniforms = {
      uCursorWorld: { value: new THREE.Vector3(0, 0, 0) },
      uCursorActive: { value: 0 },
      uGlowScale: { value: 300 },
      uGlowColor: { value: new THREE.Color(0.86, 0.68, 0.28) },
    };

    const makeGlassMaterial = (withCursorGlow: boolean, baseIridescence = 0.55) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(isDarkRef.current ? 0x17171b : 0xe4dfd3),
        roughness: 0.36,
        metalness: 0.06,
        clearcoat: 0.7,
        clearcoatRoughness: 0.12,
        specularIntensity: 0.7,
        iridescence: baseIridescence,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [250, 650],
        envMapIntensity: 1.0,
      });

      if (withCursorGlow) {
        mat.onBeforeCompile = (shader) => {
          shader.uniforms.uCursorWorld = glowUniforms.uCursorWorld;
          shader.uniforms.uCursorActive = glowUniforms.uCursorActive;
          shader.uniforms.uGlowScale = glowUniforms.uGlowScale;
          shader.uniforms.uGlowColor = glowUniforms.uGlowColor;

          shader.vertexShader = shader.vertexShader
            .replace(
              "#include <common>",
              `#include <common>
               varying vec3 vWorldPosGlow;`,
            )
            .replace(
              "#include <worldpos_vertex>",
              `#include <worldpos_vertex>
               vWorldPosGlow = (modelMatrix * vec4(transformed, 1.0)).xyz;`,
            );

          shader.fragmentShader = shader.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>
               uniform vec3 uCursorWorld;
               uniform float uCursorActive;
               uniform float uGlowScale;
               uniform vec3 uGlowColor;
               varying vec3 vWorldPosGlow;`,
            )
            .replace(
              "#include <emissivemap_fragment>",
              `#include <emissivemap_fragment>
               float dGlow = length(vWorldPosGlow.xy - uCursorWorld.xy);
               float falloff = exp(-1.6 * pow(dGlow / max(uGlowScale, 1.0), 2.0));
               totalEmissiveRadiance += uGlowColor * 0.22 * falloff * uCursorActive;`,
            );
        };
      }
      return mat;
    };

    // Canvases & textures
    const panelCanvas = document.createElement("canvas");
    const panelTexture = new THREE.CanvasTexture(panelCanvas);
    panelTexture.colorSpace = THREE.SRGBColorSpace;
    panelTexture.anisotropy = 4;

    const navCanvas = document.createElement("canvas");
    const navTexture = new THREE.CanvasTexture(navCanvas);
    navTexture.colorSpace = THREE.SRGBColorSpace;

    const panelPrintMat = new THREE.MeshBasicMaterial({
      map: panelTexture,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    const navPrintMat = new THREE.MeshBasicMaterial({
      map: navTexture,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });

    const blockGroup = new THREE.Group();
    scene.add(blockGroup);

    const pieces: PieceState[] = [];
    const pieceMaterials: THREE.MeshPhysicalMaterial[] = [];

    // Nav piece
    const navMat = makeGlassMaterial(true, 0.55);
    pieceMaterials.push(navMat);
    const navMesh = new THREE.Mesh(new THREE.BufferGeometry(), navMat);
    const navPrintMesh = new THREE.Mesh(new THREE.BufferGeometry(), navPrintMat);
    navMesh.add(navPrintMesh);
    blockGroup.add(navMesh);

    pieces.push({
      id: "NAV",
      isNav: true,
      mesh: navMesh,
      printMesh: navPrintMesh,
      basePos: new THREE.Vector3(),
      zSpring: 0,
      zVel: 0,
      rotXSpring: 0,
      rotYSpring: 0,
      rotXVel: 0,
      rotYVel: 0,
      shatterDelay: 0,
      flyVel: new THREE.Vector3(0, -180, 520),
      tumbleAxis: new THREE.Vector3(0.4, 0.8, 0.3).normalize(),
      tumbleAngle: 2.3,
    });

    // 5 shard cells
    CELLS.forEach((cell, idx) => {
      const mat = makeGlassMaterial(true, 0.55);
      pieceMaterials.push(mat);
      const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
      const printMesh = new THREE.Mesh(new THREE.BufferGeometry(), panelPrintMat);
      mesh.add(printMesh);
      blockGroup.add(mesh);

      const angle = (idx / CELLS.length) * Math.PI * 2 + 0.5;
      pieces.push({
        id: cell.id,
        isNav: false,
        mesh,
        printMesh,
        basePos: new THREE.Vector3(),
        zSpring: 0,
        zVel: 0,
        rotXSpring: 0,
        rotYSpring: 0,
        rotXVel: 0,
        rotYVel: 0,
        shatterDelay: (idx + 1) * 0.032,
        flyVel: new THREE.Vector3(
          Math.cos(angle) * 320,
          Math.sin(angle) * 200 - 240,
          440 + idx * 75,
        ),
        tumbleAxis: new THREE.Vector3(
          Math.sin(idx * 2.1 + 1),
          Math.cos(idx * 1.7 + 0.5),
          Math.sin(idx * 3.3),
        ).normalize(),
        tumbleAngle: 2.1 + idx * 0.32,
      });
    });

    // Back sliver shard for second view
    const sliverMat = makeGlassMaterial(false, 0.35);
    const sliverMesh = new THREE.Mesh(new THREE.BufferGeometry(), sliverMat);
    sliverMesh.visible = false;
    scene.add(sliverMesh);

    // Layout metrics
    let W = container.clientWidth || 1440;
    let H = container.clientHeight || 900;
    let blockW = 1200;
    let blockH = 700;
    let navW = 1200;
    let navH = 76;
    let panelW = 1200;
    let panelH = 610;
    let S = 1;
    let panelCenterY = 0;

    // Live animated points
    const currentPts: Pt2[] = BASE_POINTS.map((p) => [...p] as Pt2);
    const pointSeeds = BASE_POINTS.map((_, i) => ({
      px: i * 1.37 + 0.4,
      py: i * 2.13 + 1.1,
      tx: 11 + (i % 5) * 2.1,
      ty: 13 + (i % 4) * 2.4,
    }));

    const rebuildGeometry = (forceStatic = false) => {
      const gap = 14 * S;
      const radius = 20 * S;
      const depth = 13 * S;
      const bevel = 2.6 * S;
      const printZ = depth / 2 + bevel + 0.4;

      // Nav slab
      if (forceStatic) {
        const navPts: Pt2[] = [
          [-navW / 2, navH / 2],
          [navW / 2, navH / 2],
          [navW / 2, -navH / 2],
          [-navW / 2, -navH / 2],
        ];
        navMesh.geometry.dispose();
        navMesh.geometry = buildShardGeometry(navPts, 0, radius, depth, bevel);
        navPrintMesh.geometry.dispose();
        navPrintMesh.geometry = buildPrintGeometry(navPts, 0, radius, navW, navH);
        navPrintMesh.position.z = printZ;
      }

      // Convert normalized [0,1] (x right, y down) into panel local coords (-panelW/2..+panelW/2, +panelH/2..-panelH/2)
      const isPortrait = W < H;
      const toLocal = ([nx, ny]: Pt2): Pt2 => {
        const px = isPortrait ? ny : nx;
        const py = isPortrait ? nx : ny;
        return [(px - 0.5) * panelW, (0.5 - py) * panelH];
      };

      CELLS.forEach((cell, idx) => {
        const piece = pieces[idx + 1];
        const worldPoly = cell.indices.map((ptIdx) => toLocal(currentPts[ptIdx]));
        const [cx, cy] = polygonCentroid(worldPoly);
        piece.basePos.set(cx, panelCenterY + cy, 0);

        const localPoly: Pt2[] = worldPoly.map(([x, y]) => [x - cx, y - cy]);
        piece.mesh.geometry.dispose();
        piece.mesh.geometry = buildShardGeometry(localPoly, gap * 0.5, radius, depth, bevel);

        if (piece.printMesh) {
          piece.printMesh.geometry.dispose();
          const printGeo = buildPrintGeometry(localPoly, gap * 0.5, radius, panelW, panelH);
          // Shift UVs by centroid offset so each shard carries its exact slice of the panel canvas
          const uv = printGeo.attributes.uv;
          for (let i = 0; i < uv.count; i++) {
            uv.setXY(i, uv.getX(i) + cx / panelW, uv.getY(i) + cy / panelH);
          }
          piece.printMesh.geometry = printGeo;
          piece.printMesh.position.z = printZ;
        }
      });
    };

    const updateLayout = () => {
      W = container.clientWidth || window.innerWidth;
      H = container.clientHeight || window.innerHeight;
      renderer.setSize(W, H);
      camera.aspect = W / H;
      const fovRad = THREE.MathUtils.degToRad(30);
      camera.position.set(0, 0, H / 2 / Math.tan(fovRad / 2));
      camera.updateProjectionMatrix();

      const isPhone = W < 640;
      const marginX = isPhone ? 16 : W * 0.055;
      const marginY = isPhone ? 16 : H * 0.085;
      blockW = Math.max(280, W - marginX * 2);
      blockH = Math.max(360, H - marginY * 2);
      S = blockW / 1730;

      const slabGap = 14;
      navW = blockW;
      navH = blockH * 0.108;
      panelW = blockW;
      panelH = blockH - navH - slabGap;

      const navCenterY = blockH / 2 - navH / 2;
      panelCenterY = -blockH / 2 + panelH / 2;

      pieces[0].basePos.set(0, navCenterY, 0);
      glowUniforms.uGlowScale.value = 300 * S;

      const canvasDpr = Math.max(1.5, Math.min(window.devicePixelRatio || 1, 2));
      drawPanelCanvas(panelCanvas, panelW, panelH, S, canvasDpr, isDarkRef.current);
      panelTexture.needsUpdate = true;

      drawNavCanvas(navCanvas, navW, navH, S, canvasDpr, isDarkRef.current);
      navTexture.needsUpdate = true;

      rebuildGeometry(true);

      // Sliver geometry
      const k = W / 1918;
      const sliverWorldPts: Pt2[] = SLIVER_FRACTIONS.map(([fx, fy]) => [
        (fx - 0.219) * W,
        (0.238 - fy) * H,
      ]);
      sliverMesh.geometry.dispose();
      sliverMesh.geometry = buildShardGeometry(sliverWorldPts, 0, 14 * k, 11 * k, 2.2 * k);
      sliverMesh.position.set((0.219 - 0.5) * W, (0.5 - 0.238) * H, 0);
    };

    themeRefreshRef.current = () => {
      scene.background = new THREE.Color(isDarkRef.current ? 0x050507 : 0xf2efe8);
      const glassColor = isDarkRef.current ? 0x17171b : 0xe4dfd3;
      for (const m of pieceMaterials) m.color.setHex(glassColor);
      sliverMat.color.setHex(glassColor);
      glowUniforms.uGlowColor.value.setRGB(
        isDarkRef.current ? 0.86 : 0.65,
        isDarkRef.current ? 0.68 : 0.48,
        isDarkRef.current ? 0.28 : 0.16,
      );
      const canvasDpr = Math.max(1.5, Math.min(window.devicePixelRatio || 1, 2));
      drawPanelCanvas(panelCanvas, panelW, panelH, S, canvasDpr, isDarkRef.current);
      panelTexture.needsUpdate = true;
      drawNavCanvas(navCanvas, navW, navH, S, canvasDpr, isDarkRef.current);
      navTexture.needsUpdate = true;
    };

    updateLayout();

    // Pointer & interaction state
    const pointerNDC = new THREE.Vector2(99, 99);
    const pointerNorm = new THREE.Vector2(0, 0); // -1..1
    let pointerInside = false;
    let cursorActiveTarget = 0;

    let tiltX = 0.8;
    let tiltY = -1.2;

    // Animation phase: "entering" -> "live" -> "shattering" -> "thesis" -> "reassembling"
    let phase: "entering" | "live" | "shattering" | "thesis" | "reassembling" = "entering";
    let phaseElapsed = 0;
    const SHATTER_DUR = 0.72;
    let hoveredPiece: PieceState | null = null;
    let hoveredSliver = false;
    let sliverScale = 0;

    shatterTriggerRef.current = (toThesis: boolean) => {
      if (toThesis && (phase === "live" || phase === "entering")) {
        phase = "shattering";
        phaseElapsed = 0;
        setViewMode("thesis");
      } else if (!toThesis && (phase === "thesis" || phase === "shattering")) {
        phase = "reassembling";
        phaseElapsed = 0;
        setViewMode("hero");
      }
    };

    const raycaster = new THREE.Raycaster();
    const cursorPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const cursorHit = new THREE.Vector3();

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointerNDC.set(nx, ny);
      pointerNorm.set(nx, ny);
      pointerInside = true;
      cursorActiveTarget = 1;
    };

    const onPointerLeave = () => {
      pointerInside = false;
      cursorActiveTarget = 0;
      hoveredPiece = null;
      hoveredSliver = false;
    };

    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", updateLayout);

    let rafId = 0;
    let lastTime = performance.now();
    let rebuildTimer = 0;

    const easeInCubic = (t: number) => t * t * t;
    const easeOutBack = (t: number) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    };

    const projectCorner = (lx: number, ly: number): Pt2 => {
      const v = new THREE.Vector3(lx, ly + panelCenterY, 0);
      v.applyMatrix4(blockGroup.matrixWorld);
      v.project(camera);
      return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H];
    };

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const tSec = now / 1000;

      // Global block tilt (0.3s exponential)
      const targetTiltY = pointerInside ? pointerNorm.x * 7 - 1.2 : -1.2;
      const targetTiltX = pointerInside ? -pointerNorm.y * 5.5 + 0.8 : 0.8;
      const alpha = 1 - Math.exp(-dt / 0.3);
      tiltX += (targetTiltX - tiltX) * alpha;
      tiltY += (targetTiltY - tiltY) * alpha;
      blockGroup.rotation.set(THREE.MathUtils.degToRad(tiltX), THREE.MathUtils.degToRad(tiltY), 0);
      blockGroup.updateMatrixWorld();

      // Cursor world position on z = 0
      glowUniforms.uCursorActive.value +=
        (cursorActiveTarget - glowUniforms.uCursorActive.value) * (1 - Math.exp(-dt * 10));

      if (pointerInside) {
        raycaster.setFromCamera(pointerNDC, camera);
        raycaster.ray.intersectPlane(cursorPlane, cursorHit);
        glowUniforms.uCursorWorld.value.copy(cursorHit);
      }

      // Live cut pattern drift + cursor push (~45x/s)
      if (phase === "live" || phase === "entering") {
        rebuildTimer += dt;
        if (rebuildTimer >= 1 / 45) {
          rebuildTimer = 0;
          const pLocalX = pointerInside ? cursorHit.x / panelW + 0.5 : -99;
          const pLocalY = pointerInside ? 0.5 - (cursorHit.y - panelCenterY) / panelH : -99;

          for (let i = 0; i < BASE_POINTS.length; i++) {
            const [bx, by] = BASE_POINTS[i];
            const [ax, ay] = DRIFT_AXES[i];
            const seed = pointSeeds[i];
            let nx = bx + (ax ? Math.sin((tSec / seed.tx) * Math.PI * 2 + seed.px) * 0.028 : 0);
            let ny = by + (ay ? Math.sin((tSec / seed.ty) * Math.PI * 2 + seed.py) * 0.045 : 0);

            if (pointerInside && (ax || ay)) {
              const dx = nx - pLocalX;
              const dy = ny - pLocalY;
              const d = Math.hypot(dx, dy);
              if (d < 0.6 && d > 0.001) {
                const push = (1 - d / 0.6) * 0.045;
                if (ax) nx += (dx / d) * push;
                if (ay) ny += (dy / d) * push;
              }
            }
            currentPts[i][0] = nx;
            currentPts[i][1] = ny;
          }
          rebuildGeometry(false);
        }
      }

      // Raycast hover
      if (phase === "live" && pointerInside) {
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(
          pieces.map((p) => p.mesh),
          false,
        );
        hoveredPiece =
          hits.length > 0 ? (pieces.find((p) => p.mesh === hits[0].object) ?? null) : null;
      } else if (phase !== "live") {
        hoveredPiece = null;
      }

      // Phase progression
      phaseElapsed += dt;
      if (phase === "entering" && phaseElapsed >= SHATTER_DUR + 0.2) {
        phase = "live";
      } else if (phase === "shattering" && phaseElapsed >= SHATTER_DUR + 0.2) {
        phase = "thesis";
      } else if (phase === "reassembling" && phaseElapsed >= SHATTER_DUR + 0.2) {
        phase = "live";
      }

      // Update each piece
      for (let i = 0; i < pieces.length; i++) {
        const p = pieces[i];
        const isHovered = hoveredPiece === p;
        const mat = p.mesh.material as THREE.MeshPhysicalMaterial;

        // Iridescence & sheen boost on hover
        const targetIrid = isHovered ? 1.0 : 0.55;
        const targetEnv = isHovered ? 1.9 : 1.0;
        mat.iridescence += (targetIrid - mat.iridescence) * (1 - Math.exp(-dt * 12));
        mat.envMapIntensity += (targetEnv - mat.envMapIntensity) * (1 - Math.exp(-dt * 12));

        // Hover spring (k = 170, c = 19)
        const targetZ = isHovered ? (p.isNav ? 32 * S : 50 * S) : 0;
        let targetRX = 0;
        let targetRY = 0;
        if (isHovered && pointerInside) {
          const dx = THREE.MathUtils.clamp((cursorHit.x - p.basePos.x) / (220 * S), -1, 1);
          const dy = THREE.MathUtils.clamp((cursorHit.y - p.basePos.y) / (180 * S), -1, 1);
          targetRY = dx * 0.22;
          targetRX = -dy * 0.22;
        }

        const k = 170;
        const c = 19;
        p.zVel += (k * (targetZ - p.zSpring) - c * p.zVel) * dt;
        p.zSpring += p.zVel * dt;
        p.rotXVel += (k * (targetRX - p.rotXSpring) - c * p.rotXVel) * dt;
        p.rotXSpring += p.rotXVel * dt;
        p.rotYVel += (k * (targetRY - p.rotYSpring) - c * p.rotYVel) * dt;
        p.rotYSpring += p.rotYVel * dt;

        // Fly / shatter offset
        let flyT = 0;
        if (phase === "shattering") {
          const raw = THREE.MathUtils.clamp((phaseElapsed - p.shatterDelay) / SHATTER_DUR, 0, 1);
          flyT = easeInCubic(raw);
        } else if (phase === "thesis") {
          flyT = 1;
        } else if (phase === "entering" || phase === "reassembling") {
          const raw = THREE.MathUtils.clamp((phaseElapsed - p.shatterDelay) / SHATTER_DUR, 0, 1);
          flyT = 1 - easeOutBack(raw);
        }

        p.mesh.visible = flyT < 0.995;
        p.mesh.position.set(
          p.basePos.x + p.flyVel.x * flyT,
          p.basePos.y + p.flyVel.y * flyT - 260 * flyT * flyT,
          p.basePos.z + p.zSpring + p.flyVel.z * flyT,
        );
        p.mesh.rotation.set(p.rotXSpring, p.rotYSpring, 0);
        if (flyT > 0.001) {
          p.mesh.rotateOnAxis(p.tumbleAxis, p.tumbleAngle * flyT);
        }
      }

      // Sliver shard in thesis view
      const showSliver = phase === "shattering" || phase === "thesis";
      const sliverTarget = showSliver && (phase === "thesis" || phaseElapsed > 0.3) ? 1 : 0;
      sliverScale += (sliverTarget - sliverScale) * (1 - Math.exp(-dt * 10));
      sliverMesh.visible = sliverScale > 0.01;
      if (sliverMesh.visible) {
        if (phase === "thesis" && pointerInside) {
          raycaster.setFromCamera(pointerNDC, camera);
          hoveredSliver = raycaster.intersectObject(sliverMesh, false).length > 0;
        } else {
          hoveredSliver = false;
        }
        sliverMesh.scale.setScalar(sliverScale);
        const wobbleX = Math.sin(tSec * 2.1) * 0.035;
        const wobbleY = Math.cos(tSec * 1.8) * 0.035;
        sliverMesh.rotation.set(
          0.08 + wobbleX + (hoveredSliver ? -0.1 : 0),
          -0.16 + wobbleY + (hoveredSliver ? 0.14 : 0),
          0,
        );
      }

      // Homography DOM overlay mapping
      if (domOverlayRef.current) {
        const showDom = phase === "live" || phase === "entering";
        domOverlayRef.current.style.opacity = showDom ? "1" : "0";
        domOverlayRef.current.style.pointerEvents = phase === "live" ? "auto" : "none";
        if (showDom) {
          const dst: Pt2[] = [
            projectCorner(-panelW / 2, panelH / 2),
            projectCorner(panelW / 2, panelH / 2),
            projectCorner(panelW / 2, -panelH / 2),
            projectCorner(-panelW / 2, -panelH / 2),
          ];
          domOverlayRef.current.style.width = `${panelW}px`;
          domOverlayRef.current.style.height = `${panelH}px`;
          domOverlayRef.current.style.transform = computeHomographyMatrix3d(panelW, panelH, dst);
        }
      }

      // Nav overlay mapping
      if (navOverlayRef.current) {
        const showNav = phase === "live" || phase === "entering";
        navOverlayRef.current.style.opacity = showNav ? "1" : "0";
        navOverlayRef.current.style.pointerEvents = phase === "live" ? "auto" : "none";
        if (showNav) {
          const navTop = pieces[0].basePos.y + navH / 2;
          const navBot = pieces[0].basePos.y - navH / 2;
          const projectNav = (lx: number, ly: number): Pt2 => {
            const v = new THREE.Vector3(lx, ly, pieces[0].zSpring);
            v.applyMatrix4(blockGroup.matrixWorld);
            v.project(camera);
            return [((v.x + 1) / 2) * W, ((1 - v.y) / 2) * H];
          };
          const dstNav: Pt2[] = [
            projectNav(-navW / 2, navTop),
            projectNav(navW / 2, navTop),
            projectNav(navW / 2, navBot),
            projectNav(-navW / 2, navBot),
          ];
          navOverlayRef.current.style.width = `${navW}px`;
          navOverlayRef.current.style.height = `${navH}px`;
          navOverlayRef.current.style.transform = computeHomographyMatrix3d(navW, navH, dstNav);
        }
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", updateLayout);
      envRT.dispose();
      pmrem.dispose();
      panelTexture.dispose();
      navTexture.dispose();
      panelPrintMat.dispose();
      navPrintMat.dispose();
      sliverMesh.geometry.dispose();
      sliverMat.dispose();
      for (const p of pieces) {
        p.mesh.geometry.dispose();
        p.printMesh?.geometry.dispose();
      }
      for (const m of pieceMaterials) m.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reduceMotion]);

  // Fallback for reduced motion or no WebGL
  if (!webglReady) {
    return (
      <section
        aria-label="The Monarch Advisors hero"
        className="relative flex min-h-svh flex-col justify-between bg-drift-band px-6 py-8 text-drift-band-text md:px-14 md:py-12"
        id="hero"
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between rounded-2xl border border-border bg-drift-ivory px-6 py-4">
          <Link className="font-serif text-lg font-semibold text-drift-espresso" to="/">
            The Monarch Advisors
          </Link>
          <div className="flex items-center gap-6">
            <Link className="text-sm text-muted-foreground hover:text-drift-espresso" to="/about">
              About
            </Link>
            <Link
              className="text-sm text-muted-foreground hover:text-drift-espresso"
              to="/services"
            >
              Services
            </Link>
            <Link className="text-sm text-muted-foreground hover:text-drift-espresso" to="/work">
              Work
            </Link>
            <button
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
              className="rounded-full border border-border p-2 text-drift-espresso"
              onClick={toggleTheme}
              type="button"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>

        <div className="mx-auto my-auto max-w-5xl py-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Independent Strategy Studio
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-drift-espresso sm:text-7xl">
            The Monarch Advisors.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Conviction-led counsel for growth, M&amp;A, and executive transformation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              className="rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              to="/work"
            >
              Explore mandates
            </Link>
            <Link
              className="text-sm font-medium text-drift-espresso underline-offset-4 hover:underline"
              to="/about"
            >
              Our thesis →
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="The Monarch Advisors interactive glass hero"
      className="relative h-svh w-full overflow-hidden bg-drift-band select-text"
      id="hero"
      ref={containerRef}
    >
      {/* WebGL Canvas */}
      <div className="absolute inset-0" ref={canvasHostRef} />

      {/* Homography-mapped transparent interactive Nav Slab overlay */}
      <div
        className="absolute left-0 top-0 z-20 flex items-center justify-end gap-6 px-6 md:px-9"
        ref={navOverlayRef}
        style={{ transformOrigin: "0 0" }}
      >
        <div className="hidden items-center gap-6 text-sm font-medium sm:flex">
          <Link
            className="text-drift-white-soft transition-colors hover:text-drift-espresso"
            to="/about"
          >
            About
          </Link>
          <Link
            className="text-drift-white-soft transition-colors hover:text-drift-espresso"
            to="/services"
          >
            Services
          </Link>
          <Link
            className="text-drift-white-soft transition-colors hover:text-drift-espresso"
            to="/work"
          >
            Work
          </Link>
        </div>
        <button
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border bg-drift-ivory/40 text-drift-espresso transition-colors hover:bg-drift-muted"
          onClick={toggleTheme}
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          type="button"
        >
          {isDark ? <Sun aria-hidden="true" size={14} /> : <Moon aria-hidden="true" size={14} />}
        </button>
        <Link
          className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          to="/contact"
        >
          Let’s talk <ArrowUpRight aria-hidden="true" size={13} />
        </Link>
      </div>

      {/* Homography-mapped transparent selectable DOM copy & hit areas */}
      <div
        className="absolute left-0 top-0 z-10 overflow-hidden"
        ref={domOverlayRef}
        style={{ transformOrigin: "0 0" }}
      >
        {/* Transparent selectable copy matching the canvas layout */}
        <div className="relative size-full text-transparent selection:bg-drift-gold/30 selection:text-drift-espresso">
          <p
            className="absolute font-mono uppercase tracking-[0.2em]"
            style={{ left: "4.3%", top: "11.5%", fontSize: "clamp(9px, 0.7vw, 13px)" }}
          >
            INDEPENDENT STRATEGY STUDIO
          </p>
          <h1
            className="absolute font-semibold leading-[0.97] tracking-[-0.045em]"
            style={{ left: "4.3%", top: "24%", fontSize: "clamp(30px, 7.8%, 130px)" }}
          >
            The Monarch
            <br />
            Advisors.
          </h1>
          <p
            className="absolute max-w-[46%]"
            style={{ left: "4.3%", top: "59%", fontSize: "clamp(12px, 1.1vw, 20px)" }}
          >
            Conviction-led counsel for growth, M&amp;A, and executive transformation. Sharp clarity
            when the stakes are highest.
          </p>

          {/* Interactive hit areas */}
          <div className="absolute flex items-center gap-6" style={{ left: "4.3%", top: "73%" }}>
            <button
              className="cursor-pointer rounded-md px-5 py-2.5 text-sm font-semibold transition-colors"
              onClick={() => navigate({ to: "/work" })}
              onMouseEnter={() => setHoveredCta(true)}
              onMouseLeave={() => setHoveredCta(false)}
              style={{
                backgroundColor: hoveredCta ? "#36d67e" : "transparent",
                color: hoveredCta ? "#050507" : "transparent",
              }}
              type="button"
            >
              Explore mandates
            </button>
            <button
              className="cursor-pointer py-2 text-sm font-medium text-transparent underline-offset-4 hover:text-drift-espresso hover:underline"
              onClick={() => shatterTriggerRef.current?.(true)}
              type="button"
            >
              Our thesis →
            </button>
          </div>
        </div>
      </div>

      {/* Second view: Five Pillars revealed after shatter */}
      <div
        aria-hidden={viewMode !== "thesis"}
        className={`pointer-events-none absolute inset-0 z-30 transition-opacity duration-500 ${
          viewMode === "thesis" ? "opacity-100 delay-200" : "opacity-0"
        }`}
      >
        {/* Back button positioned over the 3D sliver */}
        <button
          className={`absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer px-4 py-2 font-sans text-xs font-medium text-drift-band-text transition-colors hover:text-[#36d67e] sm:text-sm ${
            viewMode === "thesis" ? "pointer-events-auto" : "pointer-events-none"
          }`}
          onClick={() => shatterTriggerRef.current?.(false)}
          ref={sliverBtnRef}
          style={{ left: "21.9%", top: "23.8%" }}
          type="button"
        >
          <span className="inline-flex items-center gap-1.5">
            <ArrowLeft aria-hidden="true" size={14} /> Back
          </span>
        </button>

        {/* Five terms column */}
        <div
          className={`absolute max-w-[90vw] sm:max-w-[38vw] ${
            viewMode === "thesis" ? "pointer-events-auto" : "pointer-events-none"
          }`}
          style={{ left: "32.4%", top: "30%" }}
        >
          <h2 className="font-serif text-xl font-semibold tracking-[-0.022em] text-drift-band-text sm:text-[1.6vw]">
            Strategy, in five pillars.
          </h2>
          <div className="mt-5 space-y-4">
            {FIVE_PILLARS.map((item) => (
              <p
                className="text-xs leading-[1.7] text-drift-white-soft sm:text-[0.82vw]"
                key={item.term}
              >
                <strong className="font-semibold text-drift-band-text">{item.term}</strong> —{" "}
                {item.desc}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
