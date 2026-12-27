"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  GraduationCap,
  BookOpen,
  FlaskConical,
  Lightbulb,
  Laptop,
} from "lucide-react";

const ICON = "journey-orbit-icon";
const COUNTER = "journey-orbit-counter";

export default function JourneyEarthOrbit() {
  const canvasWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    const size = container.clientWidth || 400;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.z = 3.7;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 1.15));
    const sun = new THREE.DirectionalLight(0xffffff, 1.9);
    sun.position.set(3, 2, 4);
    scene.add(sun);

    const tilt = new THREE.Group();
    tilt.rotation.z = 0.41;
    scene.add(tilt);

    const earthGeo = new THREE.SphereGeometry(1, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      shininess: 14,
      specular: new THREE.Color(0x1f3f75),
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    tilt.add(earth);

    // Soft blue halo around the Earth.
    const haloGeo = new THREE.SphereGeometry(1.14, 48, 48);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x3b9eff,
      transparent: true,
      opacity: 0.16,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    tilt.add(halo);

    const texture = new THREE.TextureLoader().load(
      "/images/globe/earth-blue-marble.jpg",
    );
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.wrapS = THREE.RepeatWrapping;
    earthMat.map = texture;
    earthMat.needsUpdate = true;

    // Tiny star field behind the Earth.
    const starCount = 140;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 7 + Math.random() * 10;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPos[i * 3 + 2] = r * Math.cos(phi) - 4;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xc9a227,
      size: 0.05,
      transparent: true,
      opacity: 0.55,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let frameId = 0;
    const animate = () => {
      earth.rotation.y += 0.0026;
      stars.rotation.y += 0.0004;
      renderer.render(scene, camera);
      if (!reduce) frameId = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      const w = container.clientWidth;
      if (!w) return;
      renderer.setSize(w, w);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      texture.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="journey-earth" aria-hidden="true">
      <div ref={canvasWrapRef} className="absolute inset-[11%]" />

      <div className="journey-orbit journey-orbit-spin inset-[7%]">
        <span className={`${ICON} left-1/2 top-0`}>
          <GraduationCap className={`w-5 h-5 ${COUNTER}`} />
        </span>
        <span className={`${ICON} left-0 top-[72%]`}>
          <BookOpen className={`w-5 h-5 ${COUNTER}`} />
        </span>
      </div>

      <div className="journey-orbit journey-orbit-spin-rev inset-[-4%] border-dotted border-[#E5C158]/80">
        <span className={`${ICON} left-1/2 top-0`}>
          <Lightbulb className={`w-5 h-5 ${COUNTER}`} />
        </span>
        <span className={`${ICON} left-1/2 top-full`}>
          <FlaskConical className={`w-5 h-5 ${COUNTER}`} />
        </span>
        <span className={`${ICON} left-[88%] top-[18%]`}>
          <Laptop className={`w-5 h-5 ${COUNTER}`} />
        </span>
      </div>
    </div>
  );
}
