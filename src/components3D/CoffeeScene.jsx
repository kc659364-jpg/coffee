import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import CoffeeCup from "./CoffeeCup";
import FloatingBeans from "./FloatingBeans";

const CoffeeScene = () => {
  return (
    <Canvas
      shadows
      camera={{
        position: [0, 1, 7],
        fov: 45,
      }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={1.8} />

      <directionalLight
        position={[5, 6, 5]}
        intensity={3}
        castShadow
      />

      <pointLight
        position={[-5, 2, 3]}
        intensity={2}
      />

      <CoffeeCup />

      <FloatingBeans />

      <Environment preset="studio" />
    </Canvas>
  );
};

export default CoffeeScene;