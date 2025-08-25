"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Perf } from "r3f-perf";
import VideoPlane from "./VideoPlane";

export default function CanvasConp() {
  return (
    <Canvas camera={{ position: [0, 0, 2] }} gl={{ antialias: true }}>
      {/* <OrbitControls /> */}
      <Perf />
      <VideoPlane />
    </Canvas>
  );
}
