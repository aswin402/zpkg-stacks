# Kinetic Motion (GSAP, Motion, Lenis)

Composable animation layer providing `SmoothScrollProvider` (Lenis + GSAP `ScrollTrigger` sync) and shared Motion presets in `src/lib/motion.ts`.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `import { motion } from "motion/react"` | Importing legacy `framer-motion` | Uses the maintained `motion` package |
| `gsap.context(() => { ... }, containerRef)` with `ctx.revert()` cleanup | Uncleaned `gsap.to` calls in `useEffect` | Prevents leaked timelines under React 19 StrictMode |
| Animate `transform` and `opacity` only | Animating `top`, `left`, `width`, `height` | Keeps animations GPU-composited at 60–120fps |
| Skip Lenis & heavy choreography when `prefers-reduced-motion: reduce` | Unconditional scroll hijacking | Preserves accessibility |
