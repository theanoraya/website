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
