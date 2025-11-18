'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, MeshDistortMaterial } from '@react-three/drei';
import { Sphere } from '@react-three/drei';

const ThreeDPreview = () => {
  return (
    <div className="h-96">
      <Canvas>
        <OrbitControls enableZoom={false} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 5, 2]} intensity={1} />
        <Sphere visible args={[1, 100, 200]} scale={2}>
          <MeshDistortMaterial
            color="#00c6ff"
            attach="material"
            distort={0.5}
            speed={2}
            roughness={0}
          />
        </Sphere>
      </Canvas>
    </div>
  );
};

export default ThreeDPreview;
