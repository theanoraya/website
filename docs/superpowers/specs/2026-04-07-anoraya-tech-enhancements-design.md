# Design Document: Anoraya Enterprises - Modern & Tech-Driven Enhancements

**Date:** 2026-04-07
**Status:** Approved
**Topic:** Immersive Animations & Technology-Driven Aesthetic Upgrade

## 1. Executive Summary
Anoraya Enterprises needs a "Modern & Technology-Driven" upgrade to its existing sleek website. This involves adding immersive, mouse-tracked animations, refined tech-driven visuals (glows, mesh patterns), and hardware-accelerated transitions to create a high-performance, interactive experience.

## 2. Goals & Success Criteria
- **Immersive Interactivity:** Add a global "Cursor Follower" and mouse-responsive background.
- **Motion Narrative:** Implement scroll-triggered reveals and staggered staggered entry animations.
- **Tech-Driven Aesthetic:** Refine colors with deep blacks (#030303), vibrant accents, and subtle noise/mesh textures.
- **High Performance:** Use GPU-accelerated animations (Framer Motion) to ensure 60fps responsiveness.

## 3. Architecture & Animation Layer
- **Framework:** React + Framer Motion for high-quality, physics-based animations.
- **Animation System:**
    - **Global Motion:** A `MotionContainer` to track mouse coordinates and distribute them via React Context.
    - **Local Motion:** Components subscribing to mouse data for subtle parallax or glow effects.
- **Performance:** Strictly animate `transform` (translate/scale/rotate) and `opacity` to avoid layout thrashing.

## 4. Enhanced UI Elements
### 4.1 Digital Pulse Background
- Subtle mesh/dot pattern that follows the mouse movement.
- Subtle "Digital Noise" overlay for an organic tech feel.

### 4.2 Interactive Hero (Future Defined)
- Staggered typography reveals using Framer Motion.
- Hero visuals with "Liquid" or "Glow" effects that respond to the mouse position.

### 4.3 Reactive Product Cards
- Cards that "tilt" slightly toward the mouse (parallax effect).
- Gradient borders that light up or "pulse" on hover.

### 4.4 Lead-Capture Forms (Advanced)
- Focused entry animations for each form group.
- Input fields with specialized focus glows and micro-animations.

## 5. Visual Refinement (Sleek Tech)
- **Primary Color:** Deepest Black (#030303).
- **Secondary Color:** Tech Blue (#007aff) or Neon Cyan.
- **Texture:** 2% noise overlay, backdrop-blur (20px-40px).

## 6. Implementation Phases
1.  **Phase 1: Animation Core:** Install `framer-motion`, create `useMousePosition` hook and `MouseProvider` context.
2.  **Phase 2: Global Enhancements:** Implement Cursor Follower and Mesh Background.
3.  **Phase 3: Hero & Component Motion:** Refactor `Hero` and `ProductCard` with entry animations and mouse-responsive tilts.
4.  **Phase 4: Scroll Experience:** Implement scroll-triggered reveals for each section.
5.  **Phase 5: Refinement:** Final polish on micro-interactions, noise textures, and performance optimization.

## 7. Testing Strategy
- **Animation Performance:** Verify 60fps using Chrome DevTools (Rendering tab).
- **Responsive Motion:** Ensure animations are disabled or simplified on low-power mobile devices (YAGNI on complex mobile motion).
- **Unit Tests:** Ensure animation logic doesn't break component accessibility (ARIA labels/roles).
