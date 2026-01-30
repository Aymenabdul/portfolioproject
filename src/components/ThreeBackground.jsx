import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Preload, Float, Environment } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

const Stars = (props) => {
    const ref = useRef();
    const [sphere] = useState(() => random.inSphere(new Float32Array(5000), { radius: 1.5 }));

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#f272c8"
                    size={0.002}
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

const AbstractShape = ({ position, color, speed }) => {
    const mesh = useRef();

    useFrame((state, delta) => {
        mesh.current.rotation.x += delta * speed;
        mesh.current.rotation.y += delta * speed * 0.5;
    });

    return (
        <Float speed={2} rotationIntensity={1} floatIntensity={1}>
            <mesh ref={mesh} position={position}>
                <icosahedronGeometry args={[1, 0]} />
                <meshStandardMaterial color={color} wireframe />
            </mesh>
        </Float>
    );
};

const ThreeBackground = () => {
    return (
        <div className="three-bg-container">
            <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 1.5]}>
                <group rotation={[0, 0, Math.PI / 4]}>
                    <StarField />
                </group>

                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 10, 5]} intensity={1} />

                <AbstractShape position={[2, 0, -5]} color="#6366f1" speed={0.2} />
                <AbstractShape position={[-2, -1, -4]} color="#ec4899" speed={0.3} />
                <AbstractShape position={[0, 2, -6]} color="#8b5cf6" speed={0.1} />

                <Preload all />
            </Canvas>
        </div>
    );
};

// Simplified StarField with optimized count
const StarField = (props) => {
    const ref = useRef();
    const count = 1500; // Reduced for performance

    // Generate random points in a sphere
    const sphere = useMemo(() => {
        const points = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const r = 1.5 * Math.cbrt(Math.random());
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);

            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            // Ensure no NaNs
            points[i * 3] = isNaN(x) ? 0 : x;
            points[i * 3 + 1] = isNaN(y) ? 0 : y;
            points[i * 3 + 2] = isNaN(z) ? 0 : z;
        }
        return points;
    }, []);

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 15; // Slower rotation for smoother feel
        ref.current.rotation.y -= delta / 20;
    });

    return (
        <group rotation={[0, 0, Math.PI / 4]}>
            <Points ref={ref} positions={sphere} stride={3} frustumCulled={false} {...props}>
                <PointMaterial
                    transparent
                    color="#ffffff"
                    size={0.003} // Slightly larger to compensate for fewer stars
                    sizeAttenuation={true}
                    depthWrite={false}
                />
            </Points>
        </group>
    );
};

export default ThreeBackground;
