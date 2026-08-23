import React, { useRef, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

export default function HeroBackground3D() {
    const { viewport } = useThree();
    const meshRef = useRef();

    // Load the texture
    const texture = useTexture('/images/gokul-hero-cropped.jpg');

    // 5. Fix image quality: Maximize sharpness and accuracy
    useMemo(() => {
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = 16;
        texture.minFilter = THREE.LinearMipmapLinearFilter;
        texture.needsUpdate = true;
    }, [texture]);

    // 1. Fix zoom & crop: Set proportions safely without over-zooming.
    // Assuming a 3:4 aspect ratio (1152x1536), we scale height slightly under viewport
    // so the whole head and torso are kept in bounds. 
    const planeHeight = viewport.height * 0.95;
    const planeWidth = planeHeight * (3 / 4);

    // 2. Fix positioning: Shift plane rightwards
    const positionX = viewport.width * 0.22; // Centers it on the right side

    // Interactivity: Subtle hover scaling
    const [hovered, setHover] = useState(false);

    useFrame((state, delta) => {
        const targetScale = hovered ? 1.02 : 1;
        meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), delta * 5.0);
    });

    return (
        <>
            {/* 3. Fix background color: Base fallback */}
            <color attach="background" args={['#0A0A0B']} />

            {/* Back-wall to catch the golden glow */}
            <mesh position={[0, 0, -2]}>
                <planeGeometry args={[viewport.width * 2, viewport.height * 2]} />
                <meshStandardMaterial color="#0A0A0B" roughness={1} />
            </mesh>

            {/* Subtle warm golden glow in the top-right area */}
            <pointLight
                position={[viewport.width * 0.35, viewport.height * 0.3, -1]}
                color="#ffb466"
                intensity={2.5}
                distance={viewport.width}
                decay={2}
            />
            <ambientLight intensity={0.1} />

            {/* Hero Photo Plane */}
            <mesh
                ref={meshRef}
                position={[positionX, 0, 0]}
                onPointerOver={() => setHover(true)}
                onPointerOut={() => setHover(false)}
            >
                <planeGeometry args={[planeWidth, planeHeight, 32, 32]} />

                {/* 6. Color accuracy: meshBasicMaterial skips dynamic shading tints, using raw image colors purely */}
                <meshBasicMaterial map={texture} transparent={true} />
            </mesh>
        </>
    );
}
