import React, {
  Component,
  Suspense,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { DesignElement, DesignSide } from '../../types';
import type { FabricPreset } from '../../data/garmentColors';
import type { MaterialGroupKey } from '../../config/productMaterialMapping';
import { MOCKUP_MODELS, type MockupModelSpec } from '../../data/mockupModels';
import { StudioLighting } from './StudioLighting';
import { GarmentModel } from './GarmentModel';
import { DEFAULT_CAMERA_DISTANCE, GarmentControls } from './GarmentControls';

export interface CaptureAngleOptions {
  transparent?: boolean;
  scale?: number;
}

export interface ProductViewer3DHandle {
  /** Captures the current 3D studio render as a PNG data URL */
  captureScreenshot: () => string | null;
  /** Moves the camera immediately to a yaw angle in degrees (0=front, 180=back, 90=side) */
  setCameraAngle: (yawDeg: number, pitchOffset?: number, distance?: number) => void;
  /** Captures a clean mockup from a specific angle, optionally with transparent background */
  captureAngle: (yawDeg: number, options?: CaptureAngleOptions) => string | null;
}

interface ProductViewer3DProps {
  garmentColor: string;
  partColors?: Partial<Record<MaterialGroupKey, string>>;
  side: DesignSide;
  elements: DesignElement[];
  modelSpec?: MockupModelSpec;
  materialPreset?: FabricPreset;
  fitScale?: number;
  autoRotate?: boolean;
  cameraResetToken?: number;
  className?: string;
  fallback?: React.ReactNode;
}

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

class ViewerErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode; resetKey?: string },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidUpdate(prevProps: { resetKey?: string }) {
    if (prevProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

/** Exposes imperative camera & screenshot helpers to the parent ref */
const SceneBridge: React.FC<{
  bridgeRef: React.MutableRefObject<ProductViewer3DHandle | null>;
  defaultDistance: number;
  defaultPitch: number;
}> = ({ bridgeRef, defaultDistance, defaultPitch }) => {
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    bridgeRef.current = {
      captureScreenshot: () => {
        gl.render(scene, camera);
        return gl.domElement.toDataURL('image/png');
      },
      setCameraAngle: (
        yawDeg: number,
        pitchOffset = defaultPitch,
        distance = defaultDistance
      ) => {
        const rad = (yawDeg * Math.PI) / 180;
        camera.position.set(
          Math.sin(rad) * distance,
          pitchOffset,
          Math.cos(rad) * distance
        );
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
        gl.render(scene, camera);
      },
      captureAngle: (yawDeg: number, options?: CaptureAngleOptions) => {
        const prevPos = camera.position.clone();
        const prevBg = scene.background;
        const prevAlpha = gl.getClearAlpha();

        const rad = (yawDeg * Math.PI) / 180;
        camera.position.set(
          Math.sin(rad) * defaultDistance,
          defaultPitch,
          Math.cos(rad) * defaultDistance
        );
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();

        if (options?.transparent) {
          scene.background = null;
          gl.setClearAlpha(0);
        }

        gl.render(scene, camera);
        const dataUrl = gl.domElement.toDataURL('image/png');

        // Restore live viewer state
        scene.background = prevBg;
        gl.setClearAlpha(prevAlpha);
        camera.position.copy(prevPos);
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
        gl.render(scene, camera);

        return dataUrl;
      },
    };
    return () => {
      bridgeRef.current = null;
    };
  }, [gl, scene, camera, bridgeRef, defaultDistance, defaultPitch]);

  return null;
};

/**
 * Interactive 3D Apparel Product Viewer powered by React Three Fiber & Three.js.
 * Supports switching across the entire GLB model library with per-model framing,
 * material presets, surface-conforming decals, and clean mockup exports.
 */
export const ProductViewer3D = forwardRef<ProductViewer3DHandle, ProductViewer3DProps>(
  (
    {
      garmentColor,
      partColors,
      side,
      elements,
      modelSpec = MOCKUP_MODELS['classic-tshirt'],
      materialPreset,
      fitScale = 1,
      autoRotate = false,
      cameraResetToken = 0,
      className = '',
      fallback,
    },
    ref
  ) => {
    const [webglSupported, setWebglSupported] = useState(true);
    const [isReady, setIsReady] = useState(false);
    const bridgeRef = useRef<ProductViewer3DHandle | null>(null);

    useEffect(() => {
      setWebglSupported(isWebGLAvailable());
    }, []);

    useImperativeHandle(ref, () => ({
      captureScreenshot: () => bridgeRef.current?.captureScreenshot() ?? null,
      setCameraAngle: (yawDeg, pitchOffset, distance) =>
        bridgeRef.current?.setCameraAngle(yawDeg, pitchOffset, distance),
      captureAngle: (yawDeg, options) =>
        bridgeRef.current?.captureAngle(yawDeg, options) ?? null,
    }));

    const fallbackUI = fallback ?? (
      <div className="flex flex-col items-center justify-center h-full text-center p-6 text-text-secondary text-sm">
        WebGL 3D preview is unavailable on this device.
      </div>
    );

    if (!webglSupported) {
      return <div className={className}>{fallbackUI}</div>;
    }

    const camDist = modelSpec.cameraDistance ?? DEFAULT_CAMERA_DISTANCE;
    const camPitch = modelSpec.cameraPitch ?? 0.08;

    return (
      <div
        className={`relative w-full h-[380px] rounded-[16px] overflow-hidden border border-border bg-[#F1F3F6] shadow-[var(--shadow-soft)] select-none ${className}`}
      >
        {/* Subtle 3D status badge */}
        <div className="pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-primary border border-border/80 shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          3D Preview
        </div>

        {/* Side badge */}
        <div className="pointer-events-none absolute top-3 right-3 z-10 rounded-full bg-white/85 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-text-secondary border border-border/80">
          {side === 'front' ? 'Front View' : 'Back View'}
        </div>

        {/* Interaction hint */}
        <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 z-10 whitespace-nowrap rounded-full bg-white/85 backdrop-blur px-2.5 py-0.5 text-[10px] font-medium text-text-secondary border border-border/70">
          Drag to rotate · Pinch to zoom
        </div>

        {!isReady && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#F1F3F6]">
            <div className="h-7 w-7 animate-spin rounded-full border-2 border-primary/20 border-t-accent" />
            <span className="text-xs font-medium text-text-secondary">
              Loading 3D garment…
            </span>
          </div>
        )}

        <ViewerErrorBoundary fallback={fallbackUI} resetKey={modelSpec.id}>
          <Canvas
            shadows="percentage"
            dpr={[1, 2]}
            camera={{
              position: [0, camPitch, camDist],
              fov: 38,
              near: 0.1,
              far: 40,
            }}
            gl={{
              antialias: true,
              alpha: true,
              preserveDrawingBuffer: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.0,
            }}
            onCreated={() => setIsReady(true)}
          >
            <StudioLighting shadowY={modelSpec.shadowY} />
            <Suspense
              fallback={
                <mesh>
                  <boxGeometry args={[0.001, 0.001, 0.001]} />
                  <meshBasicMaterial transparent opacity={0} />
                </mesh>
              }
            >
              <GarmentModel
                color={garmentColor}
                partColors={partColors}
                elements={elements}
                modelSpec={modelSpec}
                materialPreset={materialPreset}
                fitScale={fitScale}
              />
            </Suspense>
            <GarmentControls
              side={side}
              autoRotate={autoRotate}
              cameraDistance={camDist}
              cameraPitch={camPitch}
              cameraResetToken={cameraResetToken}
            />
            <SceneBridge
              bridgeRef={bridgeRef}
              defaultDistance={camDist}
              defaultPitch={camPitch}
            />
          </Canvas>
        </ViewerErrorBoundary>
      </div>
    );
  }
);

ProductViewer3D.displayName = 'ProductViewer3D';
