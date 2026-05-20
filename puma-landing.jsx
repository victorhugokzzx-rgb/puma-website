
import { useState, useEffect, useRef, Suspense, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, Sphere, Torus, Box, Cylinder } from "@react-three/drei";
import * as THREE from "three";

// ─── PUMA SHOE 3D MODEL ────────────────────────────────────────────────────────
function PumaShoe({ mouse }) {
  const groupRef = useRef();
  const time = useRef(0);

  useFrame((state, delta) => {
    time.current += delta;
    if (!groupRef.current) return;

    // Slow auto-rotation
    groupRef.current.rotation.y += delta * 0.4;

    // Floating
    groupRef.current.position.y = Math.sin(time.current * 0.8) * 0.12;

    // Mouse parallax
    if (mouse) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        mouse.y * 0.3,
        0.05
      );
    }
  });

  // Materials
  const whiteMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#f0f0f0",
    roughness: 0.2,
    metalness: 0.05,
    reflectivity: 0.8,
  }), []);

  const redMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#ff1a1a",
    roughness: 0.3,
    metalness: 0.2,
    emissive: "#cc0000",
    emissiveIntensity: 0.3,
  }), []);

  const darkMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#111111",
    roughness: 0.4,
    metalness: 0.3,
  }), []);

  const grayMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#aaaaaa",
    roughness: 0.3,
    metalness: 0.1,
  }), []);

  const soleMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#e8e8e8",
    roughness: 0.5,
    metalness: 0.0,
  }), []);

  const midsoleMat = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#dddddd",
    roughness: 0.6,
  }), []);

  return (
    <group ref={groupRef} rotation={[0.15, -0.5, 0.08]} scale={1.0}>
      {/* ── OUTSOLE ── */}
      <mesh material={darkMat} position={[0, -0.72, 0.1]}>
        <boxGeometry args={[1.55, 0.13, 0.62]} />
      </mesh>
      {/* Heel outsole bump */}
      <mesh material={darkMat} position={[-0.45, -0.68, 0.1]}>
        <boxGeometry args={[0.55, 0.08, 0.6]} />
      </mesh>
      {/* Toe outsole bump */}
      <mesh material={darkMat} position={[0.6, -0.68, 0.09]}>
        <cylinderGeometry args={[0.2, 0.22, 0.09, 16]} />
      </mesh>
      {/* Outsole grooves */}
      {[-0.3, -0.05, 0.2, 0.45].map((x, i) => (
        <mesh key={i} material={new THREE.MeshPhysicalMaterial({ color: "#1a1a1a", roughness: 0.8 })} position={[x, -0.77, 0.1]}>
          <boxGeometry args={[0.07, 0.04, 0.58]} />
        </mesh>
      ))}

      {/* ── MIDSOLE ── */}
      <mesh material={midsoleMat} position={[0, -0.58, 0.1]}>
        <boxGeometry args={[1.5, 0.17, 0.58]} />
      </mesh>
      {/* Midsole curve at toe */}
      <mesh material={midsoleMat} position={[0.65, -0.54, 0.1]} rotation={[0, 0, -0.3]}>
        <cylinderGeometry args={[0.15, 0.15, 0.56, 16]} />
      </mesh>

      {/* ── UPPER MAIN BODY ── */}
      {/* Center upper */}
      <mesh material={whiteMat} position={[0, -0.18, 0.08]}>
        <boxGeometry args={[1.3, 0.55, 0.5]} />
      </mesh>
      {/* Upper curve toe box */}
      <mesh material={whiteMat} position={[0.6, -0.22, 0.08]}>
        <sphereGeometry args={[0.26, 16, 12]} />
      </mesh>
      {/* Upper heel counter */}
      <mesh material={whiteMat} position={[-0.55, -0.15, 0.08]}>
        <boxGeometry args={[0.42, 0.62, 0.5]} />
      </mesh>
      <mesh material={whiteMat} position={[-0.6, -0.08, 0.08]}>
        <sphereGeometry args={[0.28, 16, 12]} />
      </mesh>

      {/* ── ANKLE COLLAR ── */}
      <mesh material={whiteMat} position={[-0.52, 0.14, 0.05]}>
        <torusGeometry args={[0.22, 0.09, 10, 20, Math.PI]} />
      </mesh>
      {/* Tongue */}
      <mesh material={whiteMat} position={[0.05, 0.05, 0.33]}>
        <boxGeometry args={[0.35, 0.55, 0.06]} />
      </mesh>
      {/* Tongue padding */}
      <mesh material={grayMat} position={[0.05, 0.04, 0.36]}>
        <boxGeometry args={[0.28, 0.45, 0.03]} />
      </mesh>

      {/* ── PUMA STRIPE (Formstrip) ── */}
      <mesh material={redMat} position={[0.0, -0.12, 0.34]} rotation={[0, 0, 0.15]}>
        <boxGeometry args={[0.85, 0.09, 0.04]} />
      </mesh>
      <mesh material={redMat} position={[0.06, -0.22, 0.34]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.75, 0.07, 0.04]} />
      </mesh>
      <mesh material={redMat} position={[0.1, -0.32, 0.34]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.6, 0.06, 0.04]} />
      </mesh>

      {/* PUMA STRIPE side (right) */}
      <mesh material={redMat} position={[0.0, -0.12, -0.18]} rotation={[0, 0, 0.15]}>
        <boxGeometry args={[0.85, 0.09, 0.04]} />
      </mesh>
      <mesh material={redMat} position={[0.06, -0.22, -0.18]} rotation={[0, 0, 0.25]}>
        <boxGeometry args={[0.75, 0.07, 0.04]} />
      </mesh>
      <mesh material={redMat} position={[0.1, -0.32, -0.18]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[0.6, 0.06, 0.04]} />
      </mesh>

      {/* ── LACES ── */}
      {[0.45, 0.25, 0.05, -0.15, -0.3].map((x, i) => (
        <mesh key={i} material={whiteMat} position={[x, 0.06, 0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.015, 0.015, 0.3, 8]} />
        </mesh>
      ))}
      {/* Lace holes */}
      {[0.45, 0.25, 0.05, -0.15, -0.3].map((x, i) => (
        <group key={i}>
          <mesh material={grayMat} position={[x, 0.05, 0.22]}>
            <cylinderGeometry args={[0.025, 0.025, 0.04, 8]} />
          </mesh>
          <mesh material={grayMat} position={[x, 0.05, 0.42]}>
            <cylinderGeometry args={[0.025, 0.025, 0.04, 8]} />
          </mesh>
        </group>
      ))}
      {/* Lace runner */}
      <mesh material={whiteMat} position={[0.05, 0.18, 0.32]}>
        <boxGeometry args={[0.85, 0.06, 0.02]} />
      </mesh>

      {/* ── HEEL TAB ── */}
      <mesh material={redMat} position={[-0.73, 0.1, 0.08]}>
        <boxGeometry args={[0.06, 0.28, 0.22]} />
      </mesh>
      <mesh material={redMat} position={[-0.76, 0.24, 0.08]}>
        <boxGeometry args={[0.04, 0.06, 0.16]} />
      </mesh>

      {/* ── HEEL ACCENT ── */}
      <mesh material={darkMat} position={[-0.65, -0.32, 0.08]}>
        <boxGeometry args={[0.18, 0.22, 0.52]} />
      </mesh>

      {/* ── MESH TEXTURE OVERLAY ── */}
      <mesh material={new THREE.MeshPhysicalMaterial({ color: "#e8e8e8", roughness: 0.8, transparent: true, opacity: 0.5, wireframe: false })} position={[0.15, -0.15, 0.08]}>
        <boxGeometry args={[0.7, 0.45, 0.52]} />
      </mesh>

      {/* ── GLOW SHADOW ── */}
      <mesh position={[0, -0.78, 0.08]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.2, 1]} />
        <meshBasicMaterial color="#ff1a1a" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}

function SceneParticles() {
  const points = useRef();
  const count = 120;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.04;
      points.current.rotation.x = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#ff3333" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function Scene3D({ mouse }) {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[-5, 2, -3]} intensity={0.8} color="#ff2222" />
      <pointLight position={[2, 3, 4]} intensity={1.5} color="#ff1a1a" distance={8} />
      <pointLight position={[-3, -1, 3]} intensity={0.6} color="#ff6666" distance={6} />
      <spotLight position={[0, 6, 3]} angle={0.4} penumbra={0.5} intensity={2} color="#ffffff" castShadow />
      <SceneParticles />
      <Float speed={1.2} rotationIntensity={0.1} floatIntensity={0.3}>
        <PumaShoe mouse={mouse} />
      </Float>
    </>
  );
}

// ─── ANIMATED TEXT ─────────────────────────────────────────────────────────────
function AnimatedChar({ char, delay }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <span style={{
      display: "inline-block",
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0px)" : "translateY(30px)",
      transition: `opacity 0.6s ease ${delay}ms, transform 0.6s ease ${delay}ms`,
    }}>
      {char === " " ? "\u00a0" : char}
    </span>
  );
}

function AnimatedHeadline({ text, baseDelay = 0, className }) {
  return (
    <span className={className}>
      {text.split("").map((char, i) => (
        <AnimatedChar key={i} char={char} delay={baseDelay + i * 35} />
      ))}
    </span>
  );
}

// ─── SCROLL REVEAL ─────────────────────────────────────────────────────────────
function useScrollReveal(threshold = 0.15) {
  const ref = useRef();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function RevealSection({ children, delay = 0, direction = "up" }) {
  const [ref, visible] = useScrollReveal();
  const transforms = { up: "translateY(60px)", down: "translateY(-60px)", left: "translateX(-60px)", right: "translateX(60px)" };
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translate(0,0)" : transforms[direction],
      filter: visible ? "blur(0px)" : "blur(8px)",
      transition: `all 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

// ─── COUNTER ANIMATION ─────────────────────────────────────────────────────────
function AnimatedCounter({ value, suffix = "" }) {
  const [count, setCount] = useState(0);
  const [ref, visible] = useScrollReveal(0.3);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const end = parseInt(value);
    const duration = 1800;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start = Math.min(start + step, end);
      setCount(Math.floor(start));
      if (start >= end) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [visible, value]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

// ─── PRODUCT CARD ──────────────────────────────────────────────────────────────
function ProductCard({ name, price, tag, emoji, delay }) {
  const [hover, setHover] = useState(false);
  const [ref, visible] = useScrollReveal(0.1);
  return (
    <div ref={ref} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? (hover ? "translateY(-12px) scale(1.02)" : "translateY(0)") : "translateY(80px)",
        transition: `all 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        background: "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,26,26,0.06) 100%)",
        border: hover ? "1px solid rgba(255,26,26,0.5)" : "1px solid rgba(255,255,255,0.08)",
        borderRadius: "20px",
        padding: "32px 24px",
        cursor: "pointer",
        backdropFilter: "blur(20px)",
        boxShadow: hover ? "0 32px 64px rgba(255,26,26,0.2), 0 0 0 1px rgba(255,26,26,0.3)" : "0 8px 32px rgba(0,0,0,0.4)",
      }}>
      <div style={{ fontSize: "72px", textAlign: "center", marginBottom: "20px", filter: hover ? "drop-shadow(0 0 20px rgba(255,26,26,0.6))" : "none", transition: "filter 0.3s ease" }}>
        {emoji}
      </div>
      {tag && (
        <div style={{ display: "inline-block", background: "#ff1a1a", color: "#fff", fontSize: "10px", fontWeight: "800", padding: "4px 12px", borderRadius: "100px", letterSpacing: "2px", marginBottom: "16px", textTransform: "uppercase" }}>
          {tag}
        </div>
      )}
      <h3 style={{ color: "#fff", fontSize: "18px", fontWeight: "700", margin: "0 0 8px", fontFamily: "inherit" }}>{name}</h3>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "20px" }}>
        <span style={{ color: "#ff1a1a", fontSize: "22px", fontWeight: "800" }}>{price}</span>
        <button style={{
          background: hover ? "#ff1a1a" : "transparent",
          border: "1px solid rgba(255,26,26,0.6)",
          color: hover ? "#fff" : "#ff1a1a",
          padding: "10px 20px",
          borderRadius: "100px",
          cursor: "pointer",
          fontSize: "12px",
          fontWeight: "700",
          letterSpacing: "1px",
          transition: "all 0.3s ease",
        }}>
          VER
        </button>
      </div>
    </div>
  );
}

// ─── TESTIMONIAL CARD ──────────────────────────────────────────────────────────
function TestimonialCard({ name, role, text, delay }) {
  const [ref, visible] = useScrollReveal(0.1);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(60px)",
      transition: `all 0.8s ease ${delay}ms`,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.08)",
      borderRadius: "20px",
      padding: "32px",
      backdropFilter: "blur(16px)",
    }}>
      <div style={{ color: "#ff1a1a", fontSize: "24px", marginBottom: "16px" }}>★★★★★</div>
      <p style={{ color: "rgba(255,255,255,0.7)", lineHeight: 1.7, marginBottom: "24px", fontSize: "15px" }}>"{text}"</p>
      <div>
        <div style={{ color: "#fff", fontWeight: "700" }}>{name}</div>
        <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "13px" }}>{role}</div>
      </div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onMove = (e) => setMouse({ x: (e.clientX / window.innerWidth - 0.5) * 2, y: -(e.clientY / window.innerHeight - 0.5) * 2 });
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll);
    return () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("scroll", onScroll); };
  }, []);

  const navStyle = {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    padding: "20px 60px",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    background: scrollY > 60 ? "rgba(9,9,9,0.92)" : "transparent",
    backdropFilter: scrollY > 60 ? "blur(24px)" : "none",
    borderBottom: scrollY > 60 ? "1px solid rgba(255,255,255,0.06)" : "none",
    transition: "all 0.4s ease",
  };

  const sectionTitle = (text, accent) => (
    <div style={{ textAlign: "center", marginBottom: "70px" }}>
      <div style={{ color: "#ff1a1a", fontSize: "11px", fontWeight: "800", letterSpacing: "5px", textTransform: "uppercase", marginBottom: "16px" }}>
        {accent}
      </div>
      <h2 style={{ color: "#fff", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: "900", margin: 0, lineHeight: 1.1 }}>
        {text}
      </h2>
    </div>
  );

  return (
    <div style={{ background: "#090909", minHeight: "100vh", fontFamily: "'Helvetica Neue', 'Arial', sans-serif", overflow: "hidden" }}>

      {/* ── NAV ── */}
      <nav style={navStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div style={{ width: "36px", height: "36px", background: "#ff1a1a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontWeight: "900", fontSize: "14px" }}>P</span>
          </div>
          <span style={{ color: "#fff", fontWeight: "900", fontSize: "22px", letterSpacing: "3px" }}>PUMA</span>
        </div>
        <div style={{ display: "flex", gap: "40px" }}>
          {["Coleção", "Performance", "Estilo", "Sobre"].map(item => (
            <a key={item} href="#" style={{ color: "rgba(255,255,255,0.7)", textDecoration: "none", fontSize: "13px", fontWeight: "600", letterSpacing: "1px", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#ff1a1a"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}>
              {item}
            </a>
          ))}
        </div>
        <button style={{ background: "#ff1a1a", color: "#fff", border: "none", padding: "12px 28px", borderRadius: "100px", fontWeight: "700", fontSize: "13px", cursor: "pointer", letterSpacing: "1px" }}>
          SHOP NOW
        </button>
      </nav>

      {/* ── HERO ── */}
      <section style={{ height: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr", alignItems: "center", padding: "0 60px", position: "relative", overflow: "hidden" }}>

        {/* BG Effects */}
        <div style={{ position: "absolute", top: "20%", right: "15%", width: "600px", height: "600px", background: "radial-gradient(circle, rgba(255,26,26,0.12) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: "10%", left: "5%", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(255,26,26,0.06) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(255,26,26,0.08) 1px, transparent 1px)", backgroundSize: "60px 60px", pointerEvents: "none", opacity: 0.3 }} />

        {/* LEFT CONTENT */}
        <div style={{ position: "relative", zIndex: 2, paddingTop: "80px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(255,26,26,0.1)", border: "1px solid rgba(255,26,26,0.3)", borderRadius: "100px", padding: "8px 18px", marginBottom: "32px" }}>
            <div style={{ width: "6px", height: "6px", background: "#ff1a1a", borderRadius: "50%", animation: "pulse 1.5s infinite" }} />
            <span style={{ color: "#ff1a1a", fontSize: "11px", fontWeight: "700", letterSpacing: "3px" }}>NOVA COLEÇÃO 2025</span>
          </div>

          <h1 style={{ color: "#fff", fontWeight: "900", lineHeight: 1.0, margin: "0 0 24px", letterSpacing: "-2px" }}>
            <div style={{ fontSize: "clamp(42px, 6vw, 80px)", overflow: "hidden" }}>
              <AnimatedHeadline text="MOVE" baseDelay={200} />
            </div>
            <div style={{ fontSize: "clamp(42px, 6vw, 80px)", overflow: "hidden" }}>
              <AnimatedHeadline text="FASTER." baseDelay={400} />
            </div>
            <div style={{ fontSize: "clamp(36px, 5vw, 68px)", color: "#ff1a1a", overflow: "hidden" }}>
              <AnimatedHeadline text="MOVE DIFFERENT." baseDelay={700} />
            </div>
          </h1>

          <p style={{
            color: "rgba(255,255,255,0.55)", fontSize: "16px", lineHeight: 1.7, maxWidth: "480px", margin: "0 0 48px",
            opacity: 1, animation: "fadeUp 0.8s ease 1.4s both",
          }}>
            Tecnologia de ponta encontra design sem compromisso. A PUMA redefine o que significa mover-se com propósito — construído para atletas, feito para todos.
          </p>

          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", animation: "fadeUp 0.8s ease 1.7s both" }}>
            <button style={{
              background: "linear-gradient(135deg, #ff1a1a, #cc0000)",
              color: "#fff", border: "none", padding: "18px 40px", borderRadius: "100px",
              fontWeight: "800", fontSize: "14px", cursor: "pointer", letterSpacing: "2px",
              boxShadow: "0 8px 40px rgba(255,26,26,0.4)",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.target.style.transform = "scale(1.05)"; e.target.style.boxShadow = "0 16px 60px rgba(255,26,26,0.5)"; }}
              onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 8px 40px rgba(255,26,26,0.4)"; }}>
              COMPRAR AGORA
            </button>
            <button style={{
              background: "transparent",
              color: "#fff", border: "1px solid rgba(255,255,255,0.25)", padding: "18px 40px", borderRadius: "100px",
              fontWeight: "700", fontSize: "14px", cursor: "pointer", letterSpacing: "2px",
              transition: "all 0.3s ease", backdropFilter: "blur(10px)",
            }}
              onMouseEnter={e => { e.target.style.borderColor = "#ff1a1a"; e.target.style.color = "#ff1a1a"; }}
              onMouseLeave={e => { e.target.style.borderColor = "rgba(255,255,255,0.25)"; e.target.style.color = "#fff"; }}>
              VER COLEÇÃO
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: "40px", marginTop: "64px", animation: "fadeUp 0.8s ease 2s both" }}>
            {[["150+", "Modelos"], ["50M+", "Atletas"], ["120", "Países"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ color: "#fff", fontWeight: "900", fontSize: "24px" }}>{num}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", letterSpacing: "2px", marginTop: "2px" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT - 3D SHOE */}
        <div style={{ position: "relative", height: "100%", display: "flex", alignItems: "center" }}>
          <div style={{
            position: "absolute", inset: 0,
            background: "radial-gradient(ellipse at center, rgba(255,26,26,0.15) 0%, transparent 65%)",
          }} />
          <Canvas
            style={{ width: "100%", height: "90vh" }}
            camera={{ position: [0, 0, 4.2], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
          >
            <Suspense fallback={null}>
              <Scene3D mouse={mouse} />
            </Suspense>
          </Canvas>
          {/* Floating labels */}
          <div style={{
            position: "absolute", top: "28%", right: "8%",
            background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.12)", borderRadius: "16px",
            padding: "14px 20px", animation: "float 3s ease-in-out infinite",
          }}>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "10px", letterSpacing: "2px" }}>TECNOLOGIA</div>
            <div style={{ color: "#fff", fontWeight: "800", fontSize: "14px" }}>PUMA CELL</div>
          </div>
          <div style={{
            position: "absolute", bottom: "30%", left: "5%",
            background: "rgba(255,26,26,0.08)", backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,26,26,0.2)", borderRadius: "16px",
            padding: "14px 20px", animation: "float 3.5s ease-in-out infinite 0.5s",
          }}>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: "10px", letterSpacing: "2px" }}>EDIÇÃO</div>
            <div style={{ color: "#ff1a1a", fontWeight: "800", fontSize: "14px" }}>LIMITADA</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: "40px", left: "50%", transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
          animation: "fadeUp 0.8s ease 2.5s both",
        }}>
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: "11px", letterSpacing: "3px" }}>SCROLL</span>
          <div style={{ width: "1px", height: "50px", background: "linear-gradient(to bottom, rgba(255,26,26,0.8), transparent)", animation: "scrollPulse 1.5s ease-in-out infinite" }} />
        </div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div style={{ background: "#ff1a1a", padding: "16px 0", overflow: "hidden", position: "relative" }}>
        <div style={{ display: "flex", animation: "marquee 20s linear infinite", whiteSpace: "nowrap", gap: "60px" }}>
          {Array(6).fill(null).map((_, i) => (
            <span key={i} style={{ color: "#fff", fontWeight: "900", fontSize: "13px", letterSpacing: "4px", flexShrink: 0 }}>
              FOREVER FASTER ◆ PUMA ◆ FOREVER FASTER ◆ PUMA ◆ FOREVER FASTER ◆ PUMA ◆
            </span>
          ))}
        </div>
      </div>

      {/* ── PRODUCTS ── */}
      <section style={{ padding: "120px 60px" }}>
        <RevealSection>
          {sectionTitle("PRODUTOS EM DESTAQUE", "— NOVA COLEÇÃO")}
        </RevealSection>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px", maxWidth: "1200px", margin: "0 auto" }}>
          <ProductCard name="PUMA RS-X³ Puzzle" price="R$ 699" tag="BEST SELLER" emoji="👟" delay={0} />
          <ProductCard name="PUMA Suede Classic" price="R$ 499" tag="NOVO" emoji="🔴" delay={120} />
          <ProductCard name="PUMA Future Rider" price="R$ 549" tag="" emoji="⚡" delay={240} />
          <ProductCard name="PUMA Velocity Nitro" price="R$ 799" tag="EXCLUSIVO" emoji="🏃" delay={360} />
        </div>
      </section>

      {/* ── TECH SECTION ── */}
      <section style={{ padding: "120px 60px", position: "relative" }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "50%", background: "linear-gradient(135deg, rgba(255,26,26,0.05), transparent)", pointerEvents: "none" }} />
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "80px", alignItems: "center" }}>
          <RevealSection direction="left">
            <div style={{ color: "#ff1a1a", fontSize: "11px", fontWeight: "800", letterSpacing: "5px", marginBottom: "24px" }}>— TECNOLOGIA</div>
            <h2 style={{ color: "#fff", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: "900", lineHeight: 1.05, margin: "0 0 28px" }}>
              ENGENHARIA<br />SEM LIMITES
            </h2>
            <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, fontSize: "16px", marginBottom: "48px" }}>
              Cada detalhe da PUMA é calculado. Da sola com amortecimento NITRO™ ao cabedal respirável em mesh técnico de alta performance — projetado para elevar cada passo ao máximo.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {[
                ["⚡ NITRO™ FOAM", "Amortecimento de próxima geração com espuma de nitrogênio"],
                ["🌬️ PWRFRAME", "Estrutura de suporte que não compromete leveza"],
                ["🔴 FORMSTRIP", "A listrada icônica agora integrada à estrutura da sola"],
              ].map(([title, desc]) => (
                <div key={title} style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
                  <div style={{ color: "#fff", fontWeight: "800", minWidth: "140px", fontSize: "13px" }}>{title}</div>
                  <div style={{ color: "rgba(255,255,255,0.45)", fontSize: "13px", lineHeight: 1.5 }}>{desc}</div>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection direction="right" delay={200}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
              {[
                { icon: "🏋️", label: "Ultra Leve", value: "180g" },
                { icon: "💨", label: "Respiração", value: "360°" },
                { icon: "🔥", label: "Durabilidade", value: "+5000km" },
                { icon: "🛡️", label: "Proteção", value: "IP67" },
              ].map(({ icon, label, value }) => (
                <div key={label} style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: "20px", padding: "28px 20px", textAlign: "center",
                  backdropFilter: "blur(10px)",
                }}>
                  <div style={{ fontSize: "36px", marginBottom: "12px" }}>{icon}</div>
                  <div style={{ color: "#ff1a1a", fontWeight: "900", fontSize: "24px", marginBottom: "6px" }}>{value}</div>
                  <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", letterSpacing: "1px" }}>{label}</div>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ padding: "100px 60px", background: "rgba(255,26,26,0.03)", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "40px", textAlign: "center" }}>
          {[
            { value: "75", suffix: "+", label: "Anos de Legado", sub: "Fundada em 1948" },
            { value: "120", suffix: "", label: "Países Presentes", sub: "Presença global" },
            { value: "14000", suffix: "+", label: "Funcionários", sub: "Em todo o mundo" },
            { value: "5", suffix: "B+", label: "Receita Anual", sub: "Em reais" },
          ].map(({ value, suffix, label, sub }) => (
            <RevealSection key={label} delay={Math.random() * 300}>
              <div>
                <div style={{ color: "#ff1a1a", fontSize: "clamp(40px, 5vw, 64px)", fontWeight: "900", lineHeight: 1 }}>
                  <AnimatedCounter value={value} suffix={suffix} />
                </div>
                <div style={{ color: "#fff", fontWeight: "700", fontSize: "15px", marginTop: "12px" }}>{label}</div>
                <div style={{ color: "rgba(255,255,255,0.3)", fontSize: "12px", marginTop: "4px" }}>{sub}</div>
              </div>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* ── NEW COLLECTION ── */}
      <section style={{ padding: "120px 60px" }}>
        <RevealSection>
          {sectionTitle("NOVA COLEÇÃO", "— SS 2025")}
        </RevealSection>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gridTemplateRows: "auto auto", gap: "20px" }}>
          {[
            { span: "row-span-2", height: "500px", label: "RUNNING PRO", tag: "LANÇAMENTO", bg: "linear-gradient(135deg, #1a0000 0%, #330000 100%)" },
            { height: "240px", label: "LIFESTYLE", tag: "NOVO", bg: "linear-gradient(135deg, #0a0a0a, #1a1a1a)" },
            { height: "240px", label: "TRAINING", tag: "POPULAR", bg: "linear-gradient(135deg, #0d0d0d, #1a0a0a)" },
            { height: "240px", label: "KIDS", tag: "ESPECIAL", bg: "linear-gradient(135deg, #0a0a1a, #0a1a0a)" },
            { height: "240px", label: "COLLAB", tag: "EXCLUSIVO", bg: "linear-gradient(135deg, #1a0a0a, #0a0a1a)" },
          ].map(({ span, height, label, tag, bg }, i) => (
            <RevealSection key={i} delay={i * 100} direction={i === 0 ? "left" : "up"}>
              <div style={{
                background: bg,
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "20px",
                height,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                padding: "28px",
                cursor: "pointer",
                overflow: "hidden",
                position: "relative",
                transition: "all 0.3s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.border = "1px solid rgba(255,26,26,0.3)"; e.currentTarget.style.transform = "scale(1.01)"; }}
                onMouseLeave={e => { e.currentTarget.style.border = "1px solid rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "scale(1)"; }}>
                <div style={{ position: "absolute", top: "20px", left: "20px", background: "#ff1a1a", color: "#fff", fontSize: "10px", fontWeight: "800", padding: "5px 12px", borderRadius: "100px", letterSpacing: "2px" }}>{tag}</div>
                <div style={{ color: "rgba(255,255,255,0.2)", fontSize: "80px", position: "absolute", right: "20px", top: "50%", transform: "translateY(-50%)" }}>👟</div>
                <div style={{ color: "#fff", fontWeight: "900", fontSize: "20px", letterSpacing: "2px" }}>{label}</div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "12px", marginTop: "4px" }}>VER COLEÇÃO →</div>
              </div>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ padding: "120px 60px", background: "rgba(255,255,255,0.01)" }}>
        <RevealSection>
          {sectionTitle("O QUE DIZEM OS ATLETAS", "— DEPOIMENTOS")}
        </RevealSection>
        <div style={{ maxWidth: "1100px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}>
          <TestimonialCard delay={0} name="Rafael M." role="Maratonista Profissional"
            text="O amortecimento NITRO é outro nível. Corri meu melhor tempo usando a PUMA Velocity — a diferença é sentida desde o primeiro km." />
          <TestimonialCard delay={150} name="Carla S." role="Atleta de CrossFit"
            text="Nunca imaginei que um tênis poderia ser tão bonito e tão funcional ao mesmo tempo. A PUMA acertou em cheio com essa coleção." />
          <TestimonialCard delay={300} name="Lucas T." role="Fashion Blogger"
            text="A Suede é um ícone eterno. Quando coloco no pé, sei que estou usando história — mas com toda a qualidade do presente." />
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={{ padding: "100px 60px" }}>
        <RevealSection>
          <div style={{
            maxWidth: "1000px", margin: "0 auto", textAlign: "center",
            background: "linear-gradient(135deg, rgba(255,26,26,0.12) 0%, rgba(255,26,26,0.04) 100%)",
            border: "1px solid rgba(255,26,26,0.25)", borderRadius: "32px",
            padding: "80px 60px",
            backdropFilter: "blur(20px)",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: "-50px", right: "-50px", width: "300px", height: "300px", background: "radial-gradient(circle, rgba(255,26,26,0.15) 0%, transparent 70%)", borderRadius: "50%" }} />
            <div style={{ color: "#ff1a1a", fontSize: "11px", fontWeight: "800", letterSpacing: "5px", marginBottom: "24px" }}>— OFERTA ESPECIAL</div>
            <h2 style={{ color: "#fff", fontSize: "clamp(36px, 5vw, 60px)", fontWeight: "900", margin: "0 0 20px" }}>PRONTO PARA EVOLUIR?</h2>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "16px", lineHeight: 1.7, maxWidth: "560px", margin: "0 auto 48px" }}>
              Junte-se a mais de 50 milhões de atletas que confiam na PUMA. Frete grátis em compras acima de R$ 300.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
              <button style={{
                background: "linear-gradient(135deg, #ff1a1a, #cc0000)", color: "#fff", border: "none",
                padding: "20px 48px", borderRadius: "100px", fontWeight: "800", fontSize: "15px", cursor: "pointer",
                letterSpacing: "2px", boxShadow: "0 8px 40px rgba(255,26,26,0.4)", transition: "all 0.3s ease",
              }}
                onMouseEnter={e => { e.target.style.transform = "translateY(-3px)"; e.target.style.boxShadow = "0 16px 60px rgba(255,26,26,0.5)"; }}
                onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 8px 40px rgba(255,26,26,0.4)"; }}>
                EXPLORAR COLEÇÃO
              </button>
            </div>
          </div>
        </RevealSection>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "80px 60px 40px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "60px", marginBottom: "60px" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                <div style={{ width: "40px", height: "40px", background: "#ff1a1a", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ color: "#fff", fontWeight: "900", fontSize: "16px" }}>P</span>
                </div>
                <span style={{ color: "#fff", fontWeight: "900", fontSize: "24px", letterSpacing: "3px" }}>PUMA</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "14px", lineHeight: 1.7, maxWidth: "280px" }}>
                Forever Faster. Criando produtos de performance e lifestyle para os atletas mais ousados do mundo.
              </p>
            </div>
            {[
              { title: "PRODUTOS", items: ["Corrida", "Futebol", "Training", "Lifestyle", "Kids"] },
              { title: "EMPRESA", items: ["Sobre a PUMA", "Carreiras", "Imprensa", "Sustentabilidade"] },
              { title: "SUPORTE", items: ["Central de Ajuda", "Rastrear Pedido", "Devoluções", "Contato"] },
            ].map(({ title, items }) => (
              <div key={title}>
                <div style={{ color: "#fff", fontWeight: "800", fontSize: "12px", letterSpacing: "3px", marginBottom: "20px" }}>{title}</div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                  {items.map(item => (
                    <li key={item}>
                      <a href="#" style={{ color: "rgba(255,255,255,0.35)", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
                        onMouseEnter={e => e.target.style.color = "#ff1a1a"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.35)"}>
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "30px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "13px" }}>© 2025 PUMA SE. Todos os direitos reservados.</div>
            <div style={{ display: "flex", gap: "24px" }}>
              {["Instagram", "Twitter", "YouTube", "TikTok"].map(s => (
                <a key={s} href="#" style={{ color: "rgba(255,255,255,0.3)", textDecoration: "none", fontSize: "12px", letterSpacing: "1px", transition: "color 0.2s" }}
                  onMouseEnter={e => e.target.style.color = "#ff1a1a"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.3)"}>
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes scrollPulse { 0%,100% { opacity: 1; height: 50px; } 50% { opacity: 0.3; height: 30px; } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #090909; }
        ::-webkit-scrollbar-thumb { background: #ff1a1a; border-radius: 4px; }
        html { scroll-behavior: smooth; }
      `}</style>
    </div>
  );
}
