import { MutableRefObject, useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";

type FittedModelProps = {
  object: THREE.Object3D;
  targetHeight: number;
  position?: [number, number, number];
  pointer: MutableRefObject<{ x: number; y: number }>;
  rotateX?: number;
  rotateY?: number;
  animate: boolean;
};

const FittedModel = ({
  object,
  targetHeight,
  position = [0, 0, 0],
  pointer,
  rotateX = 0.14,
  rotateY = 0.28,
  animate,
}: FittedModelProps) => {
  const rig = useRef<THREE.Group>(null);
  const fit = useRef<THREE.Group>(null);
  const invalidate = useThree((state) => state.invalidate);

  useLayoutEffect(() => {
    const fitGroup = fit.current;
    if (!fitGroup) return;

    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const scale = size.y > 0 ? targetHeight / size.y : 1;

    fitGroup.scale.setScalar(scale);
    fitGroup.position.set(
      -center.x * scale,
      -box.min.y * scale,
      -center.z * scale
    );

    object.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    if (!animate && rig.current) {
      rig.current.rotation.set(0, 0, 0);
    }
    invalidate();
  }, [object, targetHeight, animate, invalidate]);

  useFrame((_state, delta) => {
    if (!animate || !rig.current) return;
    const damping = 1 - Math.exp(-4 * Math.min(delta, 0.1));
    rig.current.rotation.y = THREE.MathUtils.lerp(
      rig.current.rotation.y,
      pointer.current.x * rotateY,
      damping
    );
    rig.current.rotation.x = THREE.MathUtils.lerp(
      rig.current.rotation.x,
      -pointer.current.y * rotateX,
      damping
    );
  });

  return (
    <group ref={rig} position={position}>
      <group ref={fit}>
        <primitive object={object} />
      </group>
    </group>
  );
};

export default FittedModel;
