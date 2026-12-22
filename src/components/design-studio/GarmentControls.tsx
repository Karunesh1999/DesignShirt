import React, { useEffect, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { DesignSide } from '../../types';

export const DEFAULT_CAMERA_DISTANCE = 3.55;

interface GarmentControlsProps {
  side: DesignSide;
  autoRotate: boolean;
  /** Increment to force camera re-center even when side is unchanged */
  cameraResetToken?: number;
  /** Incrementing signal or explicit preset angle for instant camera jumps */
  presetAngle?: number | null;
}

/**
 * Interactive OrbitControls with:
 * - Front-facing default camera
 * - Smooth animated transitions between Front (0°) and Back (180°) views
 * - 360° auto-rotate toggle
 * - Mobile touch pinch-to-zoom & drag rotation
 */
export const GarmentControls: React.FC<GarmentControlsProps> = ({
  side,
  autoRotate,
  cameraResetToken = 0,
  presetAngle = null,
}) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const isTransitioning = useRef(false);
  const targetPos = useRef(new THREE.Vector3(0, 0.08, DEFAULT_CAMERA_DISTANCE));

  // Trigger smooth transition when user toggles Front / Back or re-clicks active view
  useEffect(() => {
    if (autoRotate) {
      isTransitioning.current = false;
      return;
    }
    const dist = Math.max(2.3, Math.min(5.2, camera.position.length() || DEFAULT_CAMERA_DISTANCE));
    const zSign = side === 'back' ? -1 : 1;
    targetPos.current.set(0, 0.08, zSign * dist);
    isTransitioning.current = true;
  }, [side, cameraResetToken, autoRotate, camera]);

  // Instant angle jump when requested (e.g. screenshot capture)
  useEffect(() => {
    if (presetAngle === null || presetAngle === undefined) return;
    const rad = (presetAngle * Math.PI) / 180;
    const dist = DEFAULT_CAMERA_DISTANCE;
    camera.position.set(Math.sin(rad) * dist, 0.08, Math.cos(rad) * dist);
    camera.lookAt(0, 0, 0);
    if (controlsRef.current) {
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
    isTransitioning.current = false;
  }, [presetAngle, camera]);

  useFrame((_, delta) => {
    if (!isTransitioning.current || autoRotate) return;
    const step = 1 - Math.exp(-delta * 7);
    camera.position.lerp(targetPos.current, step);
    controlsRef.current?.update();
    if (camera.position.distanceTo(targetPos.current) < 0.015) {
      camera.position.copy(targetPos.current);
      controlsRef.current?.update();
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      autoRotate={autoRotate}
      autoRotateSpeed={2.2}
      minDistance={1.9}
      maxDistance={5.8}
      minPolarAngle={Math.PI * 0.22}
      maxPolarAngle={Math.PI * 0.78}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
};
