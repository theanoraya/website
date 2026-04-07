import './ProductCard.css';

interface ProductCardProps {
  title: string;
  description: string;
}

export default function ProductCard({ title, description }: ProductCardProps) {
  return (
    <div className="product-card">
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="btn-secondary">Learn More</button>
    </div>
  );
}
