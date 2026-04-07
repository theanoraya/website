import { motion } from 'framer-motion';
import '../components/ContactForm.css';

export default function Collaborate() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Collaboration proposal sent! We will review and get back to you.');
  };

  return (
    <motion.div 
      className="form-page"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
    >
      <h1>Partner with Anoraya.</h1>
      <motion.form 
        className="contact-form" 
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input id="name" type="text" placeholder="Jane Smith" required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="jane@example.com" required />
        </div>
        <div className="form-group">
          <label htmlFor="collab">Collaboration Type</label>
          <select id="collab">
            <option>New Idea</option>
            <option>Content Creation</option>
            <option>Investment</option>
            <option>Other</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="vision">Vision</label>
          <textarea id="vision" rows={5} placeholder="What do you have in mind?"></textarea>
        </div>
        <button type="submit" className="btn-primary">Send Proposal</button>
      </motion.form>
    </motion.div>
  );
}
