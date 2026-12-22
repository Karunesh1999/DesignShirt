import React from 'react';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

interface StudioLightingProps {
  /** Vertical position of the floor contact shadow plane in world units */
  shadowY?: number;
}

/**
 * Neutral commercial apparel photography lighting rig.
 * Soft key + cool fill + gentle rim light + studio softbox environment
 * + grounded contact shadow beneath the garment.
 */
export const StudioLighting: React.FC<StudioLightingProps> = ({ shadowY = -1.04 }) => {
  return (
    <>
      <color attach="background" args={['#F1F3F6']} />

      {/* Base ambient bounce from studio walls */}
      <hemisphereLight args={['#FFFFFF', '#DCE2E9', 0.85]} />

      {/* Primary softbox key light (front-right, slightly above) */}
      <directionalLight
        position={[3.2, 4.2, 4.5]}
        intensity={1.35}
        color="#FFFDF9"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={15}
        shadow-camera-left={-2.5}
        shadow-camera-right={2.5}
        shadow-camera-top={2.5}
        shadow-camera-bottom={-2.5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.025}
        shadow-radius={4}
      />

      {/* Soft cool fill light (front-left) to reveal garment folds without harsh shadows */}
      <directionalLight position={[-3.5, 1.8, 3.0]} intensity={0.62} color="#F2F6FC" />

      {/* Back/rim light to cleanly separate white & dark garments from the neutral backdrop */}
      <directionalLight position={[0.0, 2.5, -4.5]} intensity={0.75} color="#FFFFFF" />

      {/* Subtle top kicker for shoulder slopes and ribbed crew collar definition */}
      <directionalLight position={[0.0, 5.0, 0.8]} intensity={0.35} color="#FFFFFF" />

      {/* Procedural studio softbox reflections (no external HDR network dependency) */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#FFFFFF"
          position={[0, 6, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#FFFDF8"
          position={[5, 2, 4]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[5, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#EDF2FA"
          position={[-5, 1.5, 3]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[6, 6, 1]}
        />
        <Lightformer
          form="ring"
          intensity={0.7}
          color="#FFFFFF"
          position={[0, 1, -5]}
          rotation={[0, 0, 0]}
          scale={8}
        />
      </Environment>

      {/* Soft grounded studio contact shadow */}
      <ContactShadows
        position={[0, shadowY, 0]}
        opacity={0.32}
        scale={5.2}
        blur={2.6}
        far={2.6}
        resolution={512}
        color="#1E293B"
      />
    </>
  );
};
