const Terms = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1 className="text-3xl font-bold mb-2">Terms & Conditions</h1>
        </div>
      </div>
      <section className="section">
        <div className="container max-w-4xl text-muted">
          <h2 className="text-2xl font-bold mb-4 text-primary">1. Acceptance of Terms</h2>
          <p className="mb-6">By accessing and using the Vaimar Healthcare website and services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services.</p>

          <h2 className="text-2xl font-bold mb-4 text-primary">2. Medical Disclaimer</h2>
          <p className="mb-6">The information provided on this website is for general informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.</p>

          <h2 className="text-2xl font-bold mb-4 text-primary">3. Service Provision</h2>
          <p className="mb-6">We reserve the right to modify or discontinue, temporarily or permanently, any service provided by Vaimar Healthcare with or without notice. We shall not be liable to you or to any third party for any modification, suspension, or discontinuance of the service.</p>
          
          <p className="text-sm">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>
    </div>
  );
};

export default Terms;
