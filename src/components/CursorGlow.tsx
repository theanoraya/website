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
