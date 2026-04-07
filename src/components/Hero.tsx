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
