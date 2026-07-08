const Privacy = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        </div>
      </div>
      <section className="section">
        <div className="container max-w-4xl text-muted">
          <h2 className="text-2xl font-bold mb-4 text-primary">1. Information Collection</h2>
          <p className="mb-6">We collect information from you when you register on our site, place an order, subscribe to our newsletter, respond to a survey, fill out a form, or use our services. This may include personal details such as your name, email address, mailing address, phone number, and medical information necessary for care provision.</p>

          <h2 className="text-2xl font-bold mb-4 text-primary">2. Use of Information</h2>
          <p className="mb-6">Any of the information we collect from you may be used to personalize your experience, improve our website, improve patient care, process transactions, or send periodic emails regarding updates or related service information.</p>

          <h2 className="text-2xl font-bold mb-4 text-primary">3. Information Protection (HIPAA Compliance)</h2>
          <p className="mb-6">We implement a variety of security measures to maintain the safety of your personal information. As a healthcare provider, we are committed to complying fully with the Health Insurance Portability and Accountability Act (HIPAA) regarding the privacy and security of your protected health information (PHI).</p>
          
          <p className="text-sm">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>
    </div>
  );
};

export default Privacy;
