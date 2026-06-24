"use client";

import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Sparkles as SparklesIcon, Brain, Cpu, Bot, Zap } from "lucide-react";
import { Html, Sparkles } from "@react-three/drei";

// A utility group that handles smooth scaling and slow rotation when active
function FadeGroup({ active, children }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const targetScale = active ? 1 : 0;
    ref.current.scale.x = THREE.MathUtils.lerp(ref.current.scale.x, targetScale, 0.1);
    ref.current.scale.y = THREE.MathUtils.lerp(ref.current.scale.y, targetScale, 0.1);
    ref.current.scale.z = THREE.MathUtils.lerp(ref.current.scale.z, targetScale, 0.1);
    
    ref.current.rotation.y += active ? 0.005 : 0.001;
    
    // Hide group and its HTML elements when scaled down
    ref.current.visible = ref.current.scale.x > 0.05;
  });

  return (
    <group ref={ref}>
      {children}
    </group>
  );
}

// 1. Predictive Analytics: 3D Line Graph peaking upwards, connected by glowing nodes and target threshold
function PredictiveAnalyticsVisual({ active }) {
  const lineRef = useRef();
  const points = [];
  const count = 7;
  
  for (let i = 0; i < count; i++) {
    const x = -1.8 + (i / (count - 1)) * 3.6;
    // Upwards exponential-like trend
    const baseVal = -1.2 + Math.pow(i / (count - 1), 2) * 2.4;
    points.push({ x, baseVal, phase: i * 0.6 });
  }

  const linePositions = new Float32Array(count * 3);

  useFrame((state) => {
    if (!active) return;
    const time = state.clock.getElapsedTime();
    
    if (lineRef.current) {
      const pos = lineRef.current.geometry.attributes.position.array;
      points.forEach((pt, idx) => {
        const y = pt.baseVal + Math.sin(time * 2.0 + pt.phase) * 0.08;
        pos[idx * 3] = pt.x;
        pos[idx * 3 + 1] = y;
        pos[idx * 3 + 2] = 0;
      });
      lineRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <FadeGroup active={active}>
      {/* Dynamic Grid Floor */}
      <gridHelper args={[6, 6, "#B60000", "#333333"]} position={[0, -1.5, 0]} rotation={[0.1, 0, 0]} />
      
      {/* Upwards trend line */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#F30808" linewidth={3} />
      </line>

      {/* Nodes on the graph */}
      {points.map((pt, idx) => (
        <group key={idx}>
          <mesh position={[pt.x, pt.baseVal, 0]}>
            <sphereGeometry args={[idx === count - 1 ? 0.12 : 0.07, 16, 16]} />
            <meshBasicMaterial color={idx === count - 1 ? "#F89A2C" : "#FFFFFF"} />
          </mesh>
          
          {idx === count - 1 && active && (
            <Html distanceFactor={8} position={[pt.x + 0.15, pt.baseVal + 0.4, 0]}>
              <div style={{
                background: 'rgba(20, 0, 0, 0.95)',
                color: '#fff',
                padding: '4px 8px',
                border: '1px solid #F30808',
                borderRadius: '4px',
                fontSize: '10px',
                whiteSpace: 'nowrap',
                fontWeight: 'bold',
                boxShadow: '0 0 10px rgba(243, 8, 8, 0.5)',
                fontFamily: 'sans-serif'
              }}>
                Segment Peak: +142% Match
              </div>
            </Html>
          )}
        </group>
      ))}

      {/* Future Target Circle */}
      <mesh position={[2, 1.4, 0]}>
        <ringGeometry args={[0.22, 0.25, 32]} />
        <meshBasicMaterial color="#F89A2C" side={THREE.DoubleSide} />
      </mesh>
    </FadeGroup>
  );
}

// 2. AI Automation Workflows: Central Core with concentric orbiting steps and trigger pulses
function AutomationWorkflowsVisual({ active }) {
  const centralRef = useRef();
  const ringRef = useRef();
  const pulseRef = useRef();

  useFrame((state) => {
    if (!active) return;
    const time = state.clock.getElapsedTime();
    if (centralRef.current) {
      centralRef.current.rotation.y = time * 0.8;
      centralRef.current.rotation.x = time * 0.4;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = time * 0.25;
    }
    if (pulseRef.current) {
      const angle = time * 1.8;
      pulseRef.current.position.x = Math.cos(angle) * 1.5;
      pulseRef.current.position.y = Math.sin(angle) * 1.5;
    }
  });

  return (
    <FadeGroup active={active}>
      {/* Central Core */}
      <mesh ref={centralRef}>
        <dodecahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#F30808" wireframe emissive="#B60000" emissiveIntensity={1.5} />
      </mesh>

      {/* Orbiting ring */}
      <group ref={ringRef}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.47, 1.5, 64]} />
          <meshBasicMaterial color="#F89A2C" side={THREE.DoubleSide} transparent opacity={0.4} />
        </mesh>
        
        {/* Email trigger step */}
        <mesh position={[1.5, 0, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#FFFFFF" />
          {active && (
            <Html distanceFactor={8} position={[0.2, 0.2, 0]}>
              <div style={{ background: 'rgba(0,0,0,0.85)', color: '#fff', border: '1px solid #333', padding: '2px 5px', borderRadius: '3px', fontSize: '9px', whiteSpace: 'nowrap', fontFamily: 'sans-serif' }}>
                Email Sent
              </div>
            </Html>
          )}
        </mesh>

        {/* Retarget ad trigger step */}
        <mesh position={[-1.5, 0, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#FFFFFF" />
          {active && (
            <Html distanceFactor={8} position={[0.2, 0.2, 0]}>
              <div style={{ background: 'rgba(0,0,0,0.85)', color: '#fff', border: '1px solid #333', padding: '2px 5px', borderRadius: '3px', fontSize: '9px', whiteSpace: 'nowrap', fontFamily: 'sans-serif' }}>
                Retarget Ad
              </div>
            </Html>
          )}
        </mesh>
      </group>

      {/* Pulsing trigger particle */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color="#F30808" />
        <pointLight color="#F30808" intensity={1.5} distance={2.5} />
      </mesh>
    </FadeGroup>
  );
}

// 3. Smart Campaign Execution: Floating A/B testing ad variant plates displaying comparative CTR results
function CampaignExecutionVisual({ active }) {
  const cardsRef = useRef();

  useFrame((state) => {
    if (!active) return;
    const time = state.clock.getElapsedTime();
    if (cardsRef.current) {
      cardsRef.current.children.forEach((card, i) => {
        card.position.y = Math.sin(time * 2.0 + i * 1.5) * 0.12;
      });
    }
  });

  return (
    <FadeGroup active={active}>
      <group ref={cardsRef}>
        {/* Ad Variant A */}
        <group position={[-1.5, 0, 0]}>
          <mesh>
            <planeGeometry args={[0.9, 1.3]} />
            <meshBasicMaterial color="#111111" transparent opacity={0.8} />
          </mesh>
          <mesh>
            <edgesGeometry args={[new THREE.PlaneGeometry(0.9, 1.3)]} />
            <lineBasicMaterial color="#444" />
          </mesh>
          {active && (
            <Html distanceFactor={8} position={[-0.4, 0.45, 0.05]}>
              <div style={{ color: '#aaa', fontSize: '9px', fontFamily: 'sans-serif' }}>
                <div style={{ fontWeight: 'bold', borderBottom: '1px solid #333', paddingBottom: '2px', color: '#fff' }}>AD CARD A</div>
                <div style={{ marginTop: '4px' }}>CTR: 1.1%</div>
                <div style={{ color: '#777' }}>Allocation: 10%</div>
              </div>
            </Html>
          )}
        </group>

        {/* Ad Variant B (Winner) */}
        <group position={[0, 0, 0.25]}>
          <mesh>
            <planeGeometry args={[1.05, 1.5]} />
            <meshBasicMaterial color="#1d0404" transparent opacity={0.9} />
          </mesh>
          <mesh>
            <edgesGeometry args={[new THREE.PlaneGeometry(1.05, 1.5)]} />
            <lineBasicMaterial color="#F30808" />
          </mesh>
          {active && (
            <Html distanceFactor={8} position={[-0.48, 0.55, 0.05]}>
              <div style={{ color: '#fff', fontSize: '9.5px', fontFamily: 'sans-serif' }}>
                <div style={{ fontWeight: 'bold', borderBottom: '1px solid #500', paddingBottom: '2px', color: '#F89A2C' }}>👑 AD CARD B (WINNER)</div>
                <div style={{ marginTop: '4px', fontWeight: 'bold' }}>CTR: 5.4%</div>
                <div style={{ color: '#F30808', fontWeight: 'bold' }}>Allocation: 80%</div>
              </div>
            </Html>
          )}
          <Sparkles count={12} scale={1.3} size={2.5} color="#F89A2C" />
        </group>

        {/* Ad Variant C */}
        <group position={[1.5, 0, 0]}>
          <mesh>
            <planeGeometry args={[0.9, 1.3]} />
            <meshBasicMaterial color="#111111" transparent opacity={0.8} />
          </mesh>
          <mesh>
            <edgesGeometry args={[new THREE.PlaneGeometry(0.9, 1.3)]} />
            <lineBasicMaterial color="#444" />
          </mesh>
          {active && (
            <Html distanceFactor={8} position={[-0.4, 0.45, 0.05]}>
              <div style={{ color: '#aaa', fontSize: '9px', fontFamily: 'sans-serif' }}>
                <div style={{ fontWeight: 'bold', borderBottom: '1px solid #333', paddingBottom: '2px', color: '#fff' }}>AD CARD C</div>
                <div style={{ marginTop: '4px' }}>CTR: 1.8%</div>
                <div style={{ color: '#777' }}>Allocation: 10%</div>
              </div>
            </Html>
          )}
        </group>
      </group>
    </FadeGroup>
  );
}

// 4. Lead Scoring Systems: Floating lead nodes passing through dynamic score filters
function LeadScoringVisual({ active }) {
  const particles = useRef([]);
  const count = 10;
  const leadMeshRefs = useRef([]);

  useEffect(() => {
    particles.current = Array.from({ length: count }).map(() => ({
      x: (Math.random() - 0.5) * 1.6,
      y: 1.4 + Math.random() * 1.2,
      z: (Math.random() - 0.5) * 0.4,
      speed: 0.015 + Math.random() * 0.02,
      score: Math.floor(45 + Math.random() * 55),
      passed: false
    }));
  }, [active]);

  useFrame(() => {
    if (!active) return;
    particles.current.forEach((p, i) => {
      p.y -= p.speed;
      if (p.y < 0) p.passed = true;
      if (p.y < -1.4) {
        p.y = 1.4 + Math.random() * 0.8;
        p.x = (Math.random() - 0.5) * 1.6;
        p.passed = false;
        p.score = Math.floor(45 + Math.random() * 55);
      }
      const mesh = leadMeshRefs.current[i];
      if (mesh) {
        mesh.position.set(p.x, p.y, p.z);
      }
    });
  });

  return (
    <FadeGroup active={active}>
      {/* Funnel filters */}
      <mesh position={[0, 0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.08, 1.1, 32]} />
        <meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} transparent opacity={0.3} />
      </mesh>
      
      <mesh position={[0, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.68, 0.7, 32]} />
        <meshBasicMaterial color="#F89A2C" side={THREE.DoubleSide} transparent opacity={0.6} />
      </mesh>

      <mesh position={[0, -0.7, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.28, 0.3, 32]} />
        <meshBasicMaterial color="#F30808" side={THREE.DoubleSide} />
      </mesh>

      {/* Leads floating down */}
      {Array.from({ length: count }).map((_, idx) => {
        const item = particles.current[idx];
        const score = item?.score || 50;
        const isHot = score >= 85;

        return (
          <mesh key={idx} ref={el => leadMeshRefs.current[idx] = el}>
            <sphereGeometry args={[0.07, 12, 12]} />
            <meshBasicMaterial 
              color={
                item?.y > 0.1 
                  ? "#ffffff" 
                  : isHot 
                    ? "#F30808" 
                    : "#333333"
              } 
              transparent
              opacity={
                item?.y > 0.1
                  ? 0.8
                  : isHot
                    ? 1.0
                    : 0.15
              }
            />
            {active && isHot && item?.y < 0.2 && item?.y > -0.6 && (
              <Html distanceFactor={8} position={[0.12, 0.12, 0]}>
                <div style={{
                  background: 'rgba(243, 8, 8, 0.95)',
                  color: '#fff',
                  border: '1px solid #F89A2C',
                  fontSize: '8px',
                  fontWeight: 'bold',
                  padding: '1px 3px',
                  borderRadius: '2px',
                  whiteSpace: 'nowrap',
                  fontFamily: 'sans-serif'
                }}>
                  Lead Score: {score}
                </div>
              </Html>
            )}
          </mesh>
        );
      })}
    </FadeGroup>
  );
}

// Master component directing visual render based on active tab
function MarketingVisualizer({ activeFeature }) {
  return (
    <group>
      <PredictiveAnalyticsVisual active={activeFeature === 0} />
      <AutomationWorkflowsVisual active={activeFeature === 1} />
      <CampaignExecutionVisual active={activeFeature === 2} />
      <LeadScoringVisual active={activeFeature === 3} />
    </group>
  );
}

const aiFeatures = [
  {
    icon: Brain,
    title: "Predictive Analytics",
    desc: "Analyze search trends and user behaviour algorithms to anticipate high-yield buyer segments before competitors."
  },
  {
    icon: Cpu,
    title: "AI Automation Workflows",
    desc: "Trigger high-velocity nurture triggers and autonomous drip marketing responses optimized in real time."
  },
  {
    icon: Bot,
    title: "Smart Campaign Execution",
    desc: "Dynamically shift ad allocation, keywords, and copy structures using multi-variant testing algorithms."
  },
  {
    icon: Zap,
    title: "Lead Scoring Systems",
    desc: "Parse CRM queries instantly to isolate and surface premium deals to internal conversion pipelines."
  }
];

const hudData = [
  { metric: "PREDICTION", value: "98.4% ACC" },
  { metric: "ACTIVE TRIGGERS", value: "1,420/hr" },
  { metric: "CAMPAIGN CTR", value: "+320% GAIN" },
  { metric: "LEAD SCORE", value: "HOT PIPELINE" }
];

export default function AILab() {
  const [activeFeature, setActiveFeature] = useState(0);
  const canvasWrapRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="ai-lab-section">
      <div className="container">
        <div className="ai-lab-grid">
          <div className="ai-content-side">
            <span className="ai-tag">
              <SparklesIcon className="h-4 w-4 text-red-600 inline mr-2 animate-pulse" />
              AI MARKETING LAB
            </span>
            <h2 className="section-title">
              The Future Of Marketing Is Already Here
            </h2>
            <p className="section-intro">
              Nexora Digital integrates cutting-edge machine learning and predictive workflows directly into performance campaigns.
            </p>

            <div className="ai-features-list">
              {aiFeatures.map((feat, idx) => {
                const Icon = feat.icon;
                return (
                  <div 
                    key={idx} 
                    className={`ai-feat-card glass-card ${activeFeature === idx ? "active" : ""}`}
                    onMouseEnter={() => setActiveFeature(idx)}
                    onClick={() => setActiveFeature(idx)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="feat-icon-wrapper">
                      <Icon className="feat-icon" />
                    </div>
                    <div className="feat-info">
                      <h3 className="feat-title">{feat.title}</h3>
                      <p className="feat-desc">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="ai-visualizer-side">
            <div className="visualizer-container" ref={canvasWrapRef}>
              {isVisible && (
                <Canvas
                  camera={{ position: [0, 0, 5], fov: 60 }}
                  frameloop="demand"
                >
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[2, 2, 5]} intensity={1} />
                  <MarketingVisualizer activeFeature={activeFeature} />
                </Canvas>
              )}
              
              <div className="hud-overlay">
                <div className="hud-metric">
                  <span className="hud-label">AI ENGINE</span>
                  <span className="hud-status online">ACTIVE</span>
                </div>
                <div className="hud-metric">
                  <span className="hud-label">{hudData[activeFeature].metric}</span>
                  <span className="hud-status">{hudData[activeFeature].value}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
