# Anoraya Enterprises Tech Enhancements Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Anoraya Enterprises website into a "Modern & Technology-Driven" experience with immersive mouse-tracked animations, scroll reveals, and refined tech aesthetics.

**Architecture:** React + Framer Motion. Uses a `MouseProvider` context to broadcast mouse coordinates for global reactive elements.

**Tech Stack:** React, Framer Motion, Lucide React, Vitest.

---

### Task 1: Animation Infrastructure

**Files:**
- Create: `src/context/MouseContext.tsx`
- Modify: `src/main.tsx`, `package.json`

- [ ] **Step 1: Install Framer Motion**
Run: `npm install framer-motion --silent`

- [ ] **Step 2: Create Mouse Context**
Create `src/context/MouseContext.tsx`:
```tsx
import React, { createContext, useContext, useState, useEffect } from 'react';

interface MousePosition {
  x: number;
  y: number;
}

const MouseContext = createContext<MousePosition>({ x: 0, y: 0 });

export const MouseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <MouseContext.Provider value={position}>
      {children}
    </MouseContext.Provider>
  );
};

export const useMousePosition = () => useContext(MouseContext);
```

- [ ] **Step 3: Wrap App with MouseProvider**
Modify `src/main.tsx`:
```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { MouseProvider } from './context/MouseContext'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MouseProvider>
      <App />
    </MouseProvider>
  </StrictMode>,
)
```

- [ ] **Step 4: Commit**
Run: `git add . && git commit -m "chore: setup framer-motion and mouse context"`

---

### Task 2: Global Visual Enhancements

**Files:**
- Create: `src/components/Background.tsx`, `src/components/Background.css`, `src/components/CursorGlow.tsx`, `src/components/CursorGlow.css`
- Modify: `src/components/Layout.tsx`, `src/styles/variables.css`

- [ ] **Step 1: Update Theme Variables**
Modify `src/styles/variables.css`:
```css
:root {
  --bg-primary: #030303; /* Deeper black */
  --bg-secondary: #080808;
  --text-primary: #ffffff;
  --text-secondary: rgba(255, 255, 255, 0.6);
  --accent-primary: #007aff;
  --accent-glow: rgba(0, 122, 255, 0.2);
  --glass-bg: rgba(255, 255, 255, 0.02);
  --glass-border: rgba(255, 255, 255, 0.05);
  --glass-blur: blur(20px);
  --transition-smooth: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
}
```

- [ ] **Step 2: Implement Mesh Background**
Create `src/components/Background.tsx`:
```tsx
import './Background.css';

export default function Background() {
  return (
    <div className="mesh-background">
      <div className="noise-overlay"></div>
    </div>
  );
}
```

- [ ] **Step 3: Style Background**
Create `src/components/Background.css`:
```css
.mesh-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  background-image: radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.05) 1px, transparent 0);
  background-size: 40px 40px;
}

.noise-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.02;
  pointer-events: none;
  background-image: url('https://grainy-gradients.vercel.app/noise.svg');
}
```

- [ ] **Step 4: Implement Cursor Glow**
Create `src/components/CursorGlow.tsx`:
```tsx
import { motion } from 'framer-motion';
import { useMousePosition } from '../context/MouseContext';
import './CursorGlow.css';

export default function CursorGlow() {
  const { x, y } = useMousePosition();

  return (
    <motion.div
      className="cursor-glow"
      animate={{
        x: x - 200,
        y: y - 200,
      }}
      transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 0.5 }}
    />
  );
}
```

- [ ] **Step 5: Style Cursor Glow**
Create `src/components/CursorGlow.css`:
```css
.cursor-glow {
  position: fixed;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, var(--accent-glow) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  filter: blur(60px);
}
```

- [ ] **Step 6: Add to Layout**
Modify `src/components/Layout.tsx`:
```tsx
import Navbar from './Navbar';
import Background from './Background';
import CursorGlow from './CursorGlow';
import { Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <>
      <Background />
      <CursorGlow />
      <Navbar />
      <main style={{ position: 'relative', z-index: 1 }}>
        <Outlet />
      </main>
    </>
  );
}
```

- [ ] **Step 7: Commit**
Run: `git add . && git commit -m "feat: immersive background and cursor glow"`

---

### Task 3: Component Motion Refinement

**Files:**
- Modify: `src/components/Hero.tsx`, `src/components/ProductCard.tsx`

- [ ] **Step 1: Animate Hero Content**
Modify `src/components/Hero.tsx` to use Framer Motion:
```tsx
import { motion } from 'framer-motion';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <motion.div 
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
      >
        <motion.span 
          className="badge"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          Featured Product
        </motion.span>
        <h1>Finoraya: The Future of Finance</h1>
        <p>Advanced stock market analysis, mutual fund insights, and comprehensive financial learning in one sleek platform.</p>
        <div className="hero-actions">
          <a href="https://finoraya.com" target="_blank" className="btn-primary">Explore Finoraya</a>
        </div>
      </motion.div>
      <div className="hero-visual">
        <motion.div 
          className="glow"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        ></motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Add 3D Tilt to ProductCard**
Modify `src/components/ProductCard.tsx`:
```tsx
import { motion, useMotionValue, useTransform } from 'framer-motion';
import './ProductCard.css';

interface ProductCardProps {
  title: string;
  description: string;
}

export default function ProductCard({ title, description }: ProductCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  function handleMouse(event: React.MouseEvent) {
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left - rect.width / 2);
    y.set(event.clientY - rect.top - rect.height / 2);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div 
      className="product-card"
      style={{ rotateX, rotateY, perspective: 1000 }}
      onMouseMove={handleMouse}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="btn-secondary">Learn More</button>
    </motion.div>
  );
}
```

- [ ] **Step 3: Commit**
Run: `git add . && git commit -m "feat: hardware-accelerated hero and reactive product cards"`

---

### Task 4: Polish & Scroll Narrative

**Files:**
- Modify: `src/pages/Home.tsx`, `src/pages/Build.tsx`, `src/pages/Collaborate.tsx`

- [ ] **Step 1: Staggered Section Reveals**
Modify `src/pages/Home.tsx` to use `whileInView` for sections.
```tsx
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';

export default function Home() {
  return (
    <div className="home-page">
      <Hero />
      <motion.section 
        className="products-section" 
        style={{ padding: '4rem' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '3rem', fontSize: '2.5rem' }}>Ecosystem Products</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
          gap: '2rem', 
          maxWidth: '1200px', 
          margin: '0 auto' 
        }}>
          <ProductCard 
            title="School Management System" 
            description="A unified portal for students, parents, and teachers to manage education seamlessly with multi-role access control."
          />
          <ProductCard 
            title="Digital Lab" 
            description="We build your ideas into reality. High-performance software, automation, and apps developed by experts."
          />
        </div>
      </motion.section>
    </div>
  );
}
```

- [ ] **Step 2: Animate Form Entry**
Modify `src/pages/Build.tsx`:
```tsx
import { motion } from 'framer-motion';
import '../components/ContactForm.css';

export default function Build() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your request. Our team will contact you shortly.');
  };

  return (
    <motion.div 
      className="form-page"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <h1>Let's build something digital.</h1>
      <motion.form 
        className="contact-form" 
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input id="name" type="text" placeholder="John Doe" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="john@example.com" required />
        </div>
        <div className="form-group">
          <label htmlFor="project">Project Type</label>
          <select id="project">
            <option>Website</option>
            <option>App</option>
            <option>Automation / Workflow</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="desc">Description</label>
          <textarea id="desc" rows={5} placeholder="Tell us about your vision..."></textarea>
        </div>
        <button type="submit" className="btn-primary">Submit Request</button>
      </motion.form>
    </motion.div>
  );
}
```

- [ ] **Step 3: Run Final Performance Audit**
Run: `npm run build`
(Check for any build errors or large bundle sizes).

- [ ] **Step 4: Final Commit**
Run: `git add . && git commit -m "feat: complete modern tech-driven experience"`
