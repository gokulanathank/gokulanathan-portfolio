/* ============================================
   DIGITAL GRID + TECHNICAL BLUEPRINT SYNTHESIS
   ============================================
   Base: A refined, minimalist technical grid.
   Overlay: Extremely subtle, scattered ML, CV,
   and creative analytical blueprint constructs.
   ============================================ */

import * as THREE from 'three';

export function initBlueprint3D() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = document.getElementById('blueprint-canvas');
    if (!canvas) return;

    // ── SCENE & FOG ──
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0c, 0.0018); // Natural edge fading directly matching CSS #0A0A0C base

    // ── CAMERA (Deeper downward architectural perspective) ──
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 3000);
    // Setting an architectural angle
    camera.position.set(0, 250, 700);

    // ── RENDERER ──
    const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    const isMobile = window.innerWidth <= 767;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.0 : 1.5));

    const group = new THREE.Group();
    scene.add(group);

    // ── 1. BASE DIGITAL GRID (Structure) ──
    const gridColorCenter = 0xebe8e1;
    const gridColorEdge = 0xc4943c;

    const gridHelper = new THREE.GridHelper(4000, 80, gridColorCenter, gridColorEdge);
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.06; // Grid constraint: 0.05 - 0.08

    gridHelper.position.y = -100;
    gridHelper.rotation.x = Math.PI / 18;
    group.add(gridHelper);

    // ── 2. TECHNICAL BLUEPRINT FRAGMENTS (Information) ──
    // Opacity structurally higher than grid as requested (0.08 - 0.15), but spatially extremely sparse
    const blueprintMat = new THREE.LineBasicMaterial({ color: 0xc4943c, transparent: true, opacity: 0.10 });
    const blueprintCopper = new THREE.LineBasicMaterial({ color: 0xb87333, transparent: true, opacity: 0.12 });
    const nodeMat = new THREE.PointsMaterial({ color: 0xebe8e1, size: 2.5, transparent: true, opacity: 0.15 });

    const fragments = new THREE.Group();
    fragments.position.y = -100;
    fragments.rotation.x = Math.PI / 18;
    group.add(fragments);

    const snap = (val) => Math.round(val / 50) * 50;

    // A. ML / AI: Linear paths & feature vectors hovering above grid
    const mlGeo = new THREE.BufferGeometry();
    const mlPts = [];
    const nodePts = [];
    for (let i = 0; i < 20; i++) {
        const baseWidth = (Math.random() - 0.5) * 2000;
        const baseDepth = (Math.random() - 0.5) * 1500;

        const sx = snap(baseWidth);
        const sz = snap(baseDepth);
        const sy = (Math.floor(Math.random() * 3)) * 50;

        const ex = sx + (Math.random() > 0.5 ? 100 : 0);
        const ez = sz + (Math.random() > 0.5 ? 100 : -100);

        mlPts.push(sx, sy, sz, ex, sy, ez);
        nodePts.push(sx, sy, sz);
    }
    mlGeo.setAttribute('position', new THREE.Float32BufferAttribute(mlPts, 3));
    const mlLines = new THREE.LineSegments(mlGeo, blueprintMat);
    fragments.add(mlLines);

    const nodesGeo = new THREE.BufferGeometry();
    nodesGeo.setAttribute('position', new THREE.Float32BufferAttribute(nodePts, 3));
    const nodes = new THREE.Points(nodesGeo, nodeMat);
    fragments.add(nodes);

    // B. CV / DESIGN: Flat Bounding boxes mapping flat to the grid layout
    for (let i = 0; i < 8; i++) {
        const w = (Math.floor(Math.random() * 3) + 1) * 50;
        const d = (Math.floor(Math.random() * 3) + 1) * 50;

        const boxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(w, 0, d));
        const box = new THREE.LineSegments(boxGeo, blueprintCopper);

        box.position.set(snap((Math.random() - 0.5) * 2000), 0, snap((Math.random() - 0.5) * 1500));
        fragments.add(box);
    }

    // C. VIDEO EDITING / ANALYTICS: Timeline measurement tracks
    for (let i = 0; i < 5; i++) {
        const trackGeo = new THREE.BufferGeometry();
        const trkPts = [];
        const xStart = snap((Math.random() - 0.5) * 2000);
        const zStart = snap((Math.random() - 0.5) * 1500);

        for (let j = 0; j < 5; j++) {
            const dx = xStart + (j * 10);
            trkPts.push(dx, 0, zStart, dx, 0, zStart - (j % 5 === 0 ? 10 : 5));
        }
        trackGeo.setAttribute('position', new THREE.Float32BufferAttribute(trkPts, 3));
        const trackMarker = new THREE.LineSegments(trackGeo, blueprintMat);
        fragments.add(trackMarker);
    }

    // ── MOUSE PARALLAX ──
    let mouseX = 0;
    let mouseY = 0;

    if (window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX - window.innerWidth / 2) * 0.0002;
            mouseY = (e.clientY - window.innerHeight / 2) * 0.0002;
        }, { passive: true });
    }

    // ── ANIMATION ──
    const clock = new THREE.Clock();
    let isVisible = true;

    document.addEventListener("visibilitychange", () => {
        isVisible = document.visibilityState === "visible";
    });

    let targetX = 0;
    let targetY = 0;
    let scrollOffset = 0;

    // Organic scroll depth interaction tracking
    window.addEventListener('scroll', () => {
        scrollOffset = window.scrollY * 0.05;
    }, { passive: true });

    function render() {
        requestAnimationFrame(render);
        if (!isVisible) return;

        const elapsedTime = clock.getElapsedTime();

        // Barely perceptible grid panning using simple sine movement
        group.rotation.y = Math.sin(elapsedTime * 0.02) * 0.01;
        // The data fragments pulse a tiny bit horizontally
        fragments.position.x = Math.sin(elapsedTime * 0.1) * 2;

        // Smooth liquid camera panning based on mouse
        targetX = mouseX * 20;
        targetY = mouseY * 20;

        camera.position.x += (targetX - camera.position.x) * 0.015;
        camera.position.y += (-targetY - camera.position.y + 250) * 0.015;

        // Push camera physically into the Z depth slightly based on smooth scroll offset
        camera.position.z += ((700 - scrollOffset) - camera.position.z) * 0.015;

        // Let lookAt organically drift based on position changes
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    // ── RESIZE HANDLER ──
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    render();
}
