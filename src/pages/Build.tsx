import '../components/ContactForm.css';

export default function Build() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your request. Our team will contact you shortly.');
  };

  return (
    <div className="form-page">
      <h1>Let's build something digital.</h1>
      <form className="contact-form" onSubmit={handleSubmit}>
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
      </form>
    </div>
  );
}
