import { shaderMaterial } from "@react-three/drei";
import { VideoTexture } from "three";

export const VideoShaderMaterial = shaderMaterial(
  {
    videoTexture: null as VideoTexture | null,
  },
  // vertex shader
  /*glsl*/ `
    varying vec2 vUv;
    
    void main() {
      vec3 newPosition = position;
      float distanceFromCenter = abs(modelMatrix * vec4(newPosition, 1.0)).x;

      float displacement = 1.0 + pow(distanceFromCenter, 2.0) * 0.3;
      newPosition.y *= displacement;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);

      vUv = uv;
    }
  `,
  // fragment shader
  /*glsl*/ `
    uniform sampler2D videoTexture;
    varying vec2 vUv;
    void main() {
      gl_FragColor.rgba = texture2D(videoTexture, vUv);
    }
  `
);
