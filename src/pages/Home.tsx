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
