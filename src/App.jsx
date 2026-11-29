
import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import "./App.css";
import { Grid, OrbitControls } from "@react-three/drei";

function OrangeBox() {
  const meshRef = useRef(null);
  const [active, setActive] = useState(false);
  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta;
      
    }
  })

  return(
    <mesh 
      ref={meshRef} 
      castShadow
      position={[-2.5, 0, 0]}
      onClick={() => setActive(!active)}
      scale={active ? 1.5 : 1}
    >
      <boxGeometry args={[1,1,1]}/>
      <meshStandardMaterial 
        color={"orange"} 
        roughness={0.8}
        metalness={0}
      />
    </mesh>
  )
}

function BlueSphere(){
  const sphereRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  useFrame(({clock}) => {
    if (sphereRef.current){
      sphereRef.current.position.y = (Math.sin(clock.elapsedTime) * 0.5)
    }
  })
  
  return (
    <mesh
      ref={sphereRef}
      castShadow
      position={[0, 0, 0]}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <sphereGeometry args={[0.7,32,32]} />
      <meshStandardMaterial 
        color={hovered ? "hotpink" : "blue"}
        roughness={0.2}
        metalness={0}
      />
    </mesh>
  )
}

function PurpleTorus() {
  const torusRef = useRef(null);
  const [active, setActive] = useState(false);

  useFrame((state, delta) => {
    if (torusRef.current){
      torusRef.current.rotation.z += (0.5 *delta);
    }
  })
  return(
    <mesh
      ref={torusRef}
      castShadow
      position={[2.5,0,0]}
      rotation={[Math.PI /4,0,0]}
      onClick={() => setActive(!active)}
    >
      <torusGeometry args={[0.7, 0.2, 16, 64]} />
      <meshStandardMaterial
        color={active ? "green" : "purple"}
        roughness={0.3}
        metalness={0.7}
      />
    </mesh>
  )
}

function Floor () {

  return(
    <mesh
      rotation={[-Math.PI /2, 0, 0]}
      receiveShadow
      position={[0,-1.5,0]}
    >
      <planeGeometry args={[20,20,1,1]} />
      <meshStandardMaterial
        color={"#001f38"}
        roughness={1}
        metalness={0}
      />
    </mesh>
  )
}

function App() {
  return (
    <div className="scene">
      <Canvas camera={{
        position: [0, 3, 8],
        fov: 60,
        near: 0.1,
        far: 100
      }} shadows>
        <ambientLight intensity={0.3} />
        <directionalLight
          position={[3, 6, 4]}
          intensity={2}
          castShadow
          shadow-mapSize={[1024,1024]}
        />
        <OrangeBox />
        <BlueSphere />
        <PurpleTorus />
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          enableZoom
          enablePan={false}
          minDistance={4}
          maxDistance={12}
          target={[0,0,0]}
        />
        <Grid
          position={[0, -1.5, 0]}
          args={[10,10]}
          cellSize={1}
          cellThickness={0.5}
          cellColor={"#6f6f6f"}
          sectionSize={5}
          sectionColor={"#9d4edd"}
          infiniteGrid
        />
        <axesHelper args={[3]} />
        <Floor />
      </Canvas>
    </div>
  );
}

export default App;
