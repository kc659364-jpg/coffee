import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const Bean = ({ position, scale = 1, speed = 1, rotation = [0, 0, 0] }) => {
  const beanRef = useRef();

  useFrame((state) => {
    if (!beanRef.current) return;

    const time = state.clock.elapsedTime * speed;

    beanRef.current.rotation.x =
      rotation[0] + Math.sin(time * 1.1) * 0.35;

    beanRef.current.rotation.y =
      rotation[1] + time * 0.8;

    beanRef.current.rotation.z =
      rotation[2] + Math.cos(time * 0.9) * 0.25;

    beanRef.current.position.y =
      position[1] + Math.sin(time * 1.4) * 0.16;

    beanRef.current.position.x =
      position[0] + Math.cos(time * 0.8) * 0.06;
  });

  return (
    <group
      ref={beanRef}
      position={position}
      scale={scale}
      rotation={rotation}
    >
      {/* Coffee Bean */}
      <mesh castShadow>
        <sphereGeometry args={[0.22, 24, 32]} />

        <meshStandardMaterial
          color="#35170f"
          roughness={0.3}
          metalness={0.05}
        />
      </mesh>

      {/* Bean Groove */}
      <mesh
        position={[0, 0, 0.205]}
        rotation={[0, 0, 0]}
      >
        <torusGeometry
          args={[0.11, 0.025, 12, 32, Math.PI]}
        />

        <meshStandardMaterial
          color="#8a5a44"
          roughness={0.4}
        />
      </mesh>
    </group>
  );
};

const FloatingBeans = () => {
  return (
    <group>
      <Bean
        position={[-1.9, 1.15, 0.3]}
        scale={0.8}
        speed={0.7}
        rotation={[0.4, 0.2, 0.5]}
      />

      <Bean
        position={[1.8, 1.45, 0.2]}
        scale={0.65}
        speed={1}
        rotation={[0.2, 0.5, 0.3]}
      />

      <Bean
        position={[2.05, -0.25, 0.4]}
        scale={0.85}
        speed={0.8}
        rotation={[0.5, 0.3, 0.7]}
      />

      <Bean
        position={[-1.85, -1.15, 0.1]}
        scale={0.6}
        speed={1.2}
        rotation={[0.3, 0.8, 0.2]}
      />

      <Bean
        position={[0.2, 2.05, -0.2]}
        scale={0.55}
        speed={0.9}
        rotation={[0.7, 0.2, 0.4]}
      />

      <Bean
        position={[-0.9, 1.8, -0.4]}
        scale={0.42}
        speed={1.3}
        rotation={[0.2, 0.6, 0.5]}
      />

      <Bean
        position={[1.15, -1.55, -0.3]}
        scale={0.5}
        speed={0.75}
        rotation={[0.6, 0.4, 0.8]}
      />

      <Bean
        position={[-2.15, 0.15, -0.5]}
        scale={0.45}
        speed={1.1}
        rotation={[0.4, 0.7, 0.3]}
      />
    </group>
  );
};

export default FloatingBeans;