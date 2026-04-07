import './Hero.css';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <span className="badge">Featured Product</span>
        <h1>Finoraya: The Future of Finance</h1>
        <p>Advanced stock market analysis, mutual fund insights, and comprehensive financial learning in one sleek platform.</p>
        <a href="https://finoraya.com" target="_blank" className="btn-primary">Explore Finoraya</a>
      </div>
      <div className="hero-visual">
        <div className="glow"></div>
      </div>
    </section>
  );
}
