import { useVideoTexture } from "@react-three/drei";
import { extend } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import { VideoShaderMaterial } from "./VideoShaderMaterial";
import { Group, ShaderMaterial } from "three";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const VideoShaderMaterialComponent = extend(VideoShaderMaterial);

const videoNum = 7;
const videoGap = 2;
const groupRange = videoNum * videoGap;
const videos = [
  "/awaards.webm",
  "/water.webm",
  "/perl.webm",
  "/parallax.webm",
  "/leniscopy.webm",
  "/morph.webm",
  "/edu.webm",
  "/axe.webm",
];

export default function VideoPlane() {
  const videoMaterials = useRef<ShaderMaterial[] | null>([]);
  const planeGroupRef = useRef<Group>(null);
  const videoTexture0 = useVideoTexture(videos[0]);
  const videoTexture1 = useVideoTexture(videos[1]);
  const videoTexture2 = useVideoTexture(videos[2]);
  const videoTexture3 = useVideoTexture(videos[3]);
  const videoTexture4 = useVideoTexture(videos[4]);
  const videoTexture5 = useVideoTexture(videos[5]);
  const videoTexture6 = useVideoTexture(videos[6]);
  const videoTexture7 = useVideoTexture(videos[7]);

  const videoTextures = useMemo(() => {
    return [
      videoTexture0,
      videoTexture1,
      videoTexture2,
      videoTexture3,
      videoTexture4,
      videoTexture5,
      videoTexture6,
      videoTexture7,
    ];
  }, [
    videoTexture0,
    videoTexture1,
    videoTexture2,
    videoTexture3,
    videoTexture4,
    videoTexture5,
    videoTexture6,
    videoTexture7,
  ]);

  useGSAP(() => {
    if (!planeGroupRef.current) return;

    gsap.to(planeGroupRef.current?.position, {
      x: -groupRange,
      scrollTrigger: {
        trigger: "#overlay",
        start: "top top",
        end: "+=10000",
        pin: true,
        scrub: true,
      },
    });
  });

  return (
    <group ref={planeGroupRef}>
      {videoTextures.map((videoTexture, index) => (
        <mesh key={index} position={[index * videoGap, 0, 0]}>
          <planeGeometry args={[1.8, 1, 8, 6]} />

          <VideoShaderMaterialComponent
            ref={(el) => {
              if (el && videoMaterials.current) {
                videoMaterials.current[index] = el;
              }
            }}
            videoTexture={videoTexture}
          />
        </mesh>
      ))}
    </group>
  );
}
