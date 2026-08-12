import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import gsap from "gsap";

const CoffeeCup = () => {
  const cupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove);

    if (cupRef.current) {
      gsap.fromTo(
        cupRef.current.scale,
        {
          x: 0,
          y: 0,
          z: 0,
        },
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 1.6,
          delay: 0.3,
          ease: "back.out(1.7)",
        }
      );
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (!cupRef.current) return;

    cupRef.current.position.y = Math.sin(time * 1.2) * 0.15;

    cupRef.current.rotation.y += 0.003;

    cupRef.current.rotation.x +=
      (mouse.current.y * 0.15 - cupRef.current.rotation.x) * 0.03;

    cupRef.current.rotation.z +=
      (-mouse.current.x * 0.15 - cupRef.current.rotation.z) * 0.03;
  });

  return (
    <group ref={cupRef}>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.2, 2.5, 64]} />
        <meshStandardMaterial
          color="#8b451f"
          roughness={0.25}
          metalness={0.05}
        />
      </mesh>

      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[1.48, 1.48, 0.12, 64]} />
        <meshStandardMaterial
          color="#26110b"
          roughness={0.15}
          metalness={0.05}
        />
      </mesh>

      <mesh
        position={[1.5, 0.3, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.7, 0.18, 24, 64]} />
        <meshStandardMaterial
          color="#8b451f"
          roughness={0.3}
        />
      </mesh>

      <mesh position={[0, 1.38, 0]}>
        <torusGeometry args={[1.2, 0.06, 16, 64]} />
        <meshStandardMaterial
          color="#d6a15e"
          roughness={0.3}
        />
      </mesh>
    </group>
  );
};

export default CoffeeCup;