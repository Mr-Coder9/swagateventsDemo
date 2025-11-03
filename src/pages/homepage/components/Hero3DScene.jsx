import React, { useRef, useEffect, useState, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Text, Float, Sparkles, PerspectiveCamera } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

// Floating Wedding Ring Component (Optimized)
const WeddingRing = React.memo(({ position, rotation }) => {
  const ringRef = useRef();
  
  useFrame((state) => {
    if (ringRef?.current) {
      ringRef.current.rotation.y += 0.01;
      ringRef.current.position.y = position?.[1] + Math.sin(state?.clock?.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh ref={ringRef} position={position} rotation={rotation}>
        <torusGeometry args={[1, 0.3, 16, 32]} />
        <meshStandardMaterial 
          color="#FFD700" 
          metalness={0.9} 
          roughness={0.1} 
          envMapIntensity={1}
        />
      </mesh>
    </Float>
  );
});

// Rose Petals Component (Optimized - Reduced count)
const RosePetals = React.memo(() => {
  const petalsRef = useRef();
  const petals = useMemo(() => {
    const temp = [];
    // Reduced from 50 to 20 for better performance
    for (let i = 0; i < 20; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 20,
          Math.random() * 10 + 5,
          (Math.random() - 0.5) * 20
        ],
        rotation: [Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI],
        speed: Math.random() * 0.02 + 0.01,
        color: Math.random() > 0.5 ? '#FF69B4' : '#DC143C'
      });
    }
    return temp;
  }, []);

  useFrame(() => {
    if (petalsRef?.current && petalsRef.current.children) {
      petalsRef.current.children.forEach((petal, i) => {
        if (petal && petals[i]) {
          petal.position.y -= petals[i].speed;
          petal.rotation.x += 0.01;
          petal.rotation.z += 0.005;
          
          if (petal.position.y < -5) {
            petal.position.y = 10;
            petal.position.x = (Math.random() - 0.5) * 20;
            petal.position.z = (Math.random() - 0.5) * 20;
          }
        }
      });
    }
  });

  return (
    <group ref={petalsRef}>
      {petals.map((petal, i) => (
        <Float key={i} speed={2} rotationIntensity={1} floatIntensity={0.5}>
          <mesh position={petal.position} rotation={petal.rotation}>
            <planeGeometry args={[0.3, 0.5]} />
            <meshStandardMaterial 
              color={petal.color} 
              transparent 
              opacity={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
});

// Champagne Bottle Component (Optimized)
const ChampagneBottle = React.memo(({ position }) => {
  const bottleRef = useRef();
  
  useFrame((state) => {
    if (bottleRef?.current) {
      bottleRef.current.rotation.y = Math.sin(state?.clock?.elapsedTime * 0.3) * 0.1;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.8}>
      <group ref={bottleRef} position={position}>
        <mesh>
          <cylinderGeometry args={[0.3, 0.4, 3, 8]} />
          <meshStandardMaterial color="#2F4F2F" metalness={0.3} roughness={0.7} />
        </mesh>
        <mesh position={[0, 1.8, 0]}>
          <cylinderGeometry args={[0.15, 0.3, 0.6, 8]} />
          <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
        </mesh>
        <Sparkles count={10} scale={2} size={2} speed={0.5} color="#FFD700" />
      </group>
    </Float>
  );
});

// Stage Spotlight Component (Optimized - no shadows)
const StageSpotlight = React.memo(({ position, target }) => {
  return (
    <group position={position}>
      <spotLight
        intensity={2}
        angle={0.3}
        penumbra={0.5}
        position={[0, 0, 0]}
        target-position={target}
        color="#FFD700"
      />
      <mesh>
        <coneGeometry args={[0.5, 1, 8]} />
        <meshStandardMaterial color="#333333" />
      </mesh>
    </group>
  );
});

// Main 3D Scene Component (Optimized)
const Scene3D = () => {
  const { camera } = useThree();
  
  useEffect(() => {
    camera?.position?.set(0, 2, 8);
  }, [camera]);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} />
      <OrbitControls 
        enablePan={false} 
        enableZoom={false} 
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 6}
        autoRotate
        autoRotateSpeed={0.5}
        dampingFactor={0.05}
      />
      
      {/* Removed Environment preset for better performance - using custom lighting instead */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#FFD700" />
      <directionalLight position={[-10, 5, -5]} intensity={0.5} color="#FFD700" />
      
      <WeddingRing position={[-3, 2, 0]} rotation={[0, 0, Math.PI / 4]} />
      <WeddingRing position={[3, 1, -2]} rotation={[Math.PI / 4, 0, 0]} />
      
      <ChampagneBottle position={[0, -1, 2]} />
      
      <StageSpotlight position={[-5, 5, -3]} target={[0, 0, 0]} />
      <StageSpotlight position={[5, 5, -3]} target={[0, 0, 0]} />
      
      <RosePetals />
      
      {/* Reduced sparkles from 100 to 40 for better performance */}
      <Sparkles count={40} scale={10} size={2} speed={0.3} color="#FFD700" />
      
      <Suspense fallback={null}>
        <Text
          position={[0, 3, -2]}
          fontSize={1.5}
          color="#FFD700"
          anchorX="center"
          anchorY="middle"
          font="/fonts/PlayfairDisplay-Bold.woff"
        >
          Swagat Events 3D
        </Text>
        
        <Text
          position={[0, 1.5, -2]}
          fontSize={0.5}
          color="#FFFFFF"
          anchorX="center"
          anchorY="middle"
          font="/fonts/Inter-Regular.woff"
        >
          Making Every Moment Memorable
        </Text>
      </Suspense>
    </>
  );
};

const Hero3DScene = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSceneReady, setIsSceneReady] = useState(false);

  useEffect(() => {
    // Initial minimum load time
    const minLoadTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 800);

    // Check if scene is actually ready (fonts, assets loaded)
    const checkSceneReady = () => {
      // Give canvas time to render
      const readyTimer = setTimeout(() => {
        setIsSceneReady(true);
      }, 1500);
      return readyTimer;
    };

    const readyTimer = checkSceneReady();

    return () => {
      clearTimeout(minLoadTimer);
      clearTimeout(readyTimer);
    };
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-background">
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-background z-10">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-accent font-body">Loading 3D Experience...</p>
          </div>
        </div>
      )}
      <Canvas
        camera={{ position: [0, 2, 8], fov: 75 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true
        }}
        performance={{ min: 0.5 }}
        dpr={[1, 1.5]}
        className={`transition-opacity duration-1000 ${isSceneReady ? 'opacity-100' : 'opacity-0'}`}
        onCreated={(state) => {
          // Optimize renderer settings
          state.gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        }}
      >
        <Suspense fallback={null}>
          <Scene3D />
        </Suspense>
      </Canvas>
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-auto">
          <motion.h1 
            className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 golden-glow"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
          >
            We Make Your Dreams Come Alive
          </motion.h1>
          
          <motion.p 
            className="font-body text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.8 }}
          >
            Premium Wedding & Event Planning Specialists crafting cinematic experiences 
            that transform your precious moments into legendary celebrations
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero3DScene;
