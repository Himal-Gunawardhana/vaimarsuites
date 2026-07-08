const About = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">About Vaimar Healthcare</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Revolutionizing Healthcare through compassionate service
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Story</h2>
            <p className="text-muted mb-4">
              At Vaimar Healthcare, our team consists of compassionate experienced professionals dedicated towards providing excellent quality healthcare services to our valued clientele. We truly believe in establishing a comfortable family atmosphere, in order to make our clients as comfortable as possible within our care.
            </p>
            <p className="text-muted mb-4">
              Over the years we've been very fortunate to serve and help numerous clients by providing quality healthcare facilities. The primary aim of our business is to help customers get excellent quality healthcare at very affordable pricing.
            </p>
            <p className="text-muted">
              We accept all forms of insurance to facilitate our customers to the fullest extent. We ensure that you can avail excellent quality healthcare services by utilizing any type of insurance.
            </p>
          </div>
            <img src="/images/about.png" alt="Vaimar Healthcare Team" className="w-full h-auto object-cover rounded-xl shadow-lg" />
        </div>
      </section>

      <section className="section bg-slate-50">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="card">
              <h3 className="text-2xl font-bold mb-2 text-primary">Mission</h3>
              <p className="text-muted">To provide exceptional, compassionate healthcare that enhances the quality of life for our clients in a comfortable, family-like environment.</p>
            </div>
            <div className="card">
              <h3 className="text-2xl font-bold mb-2 text-primary">Vision</h3>
              <p className="text-muted">To be the leading provider of personalized healthcare services, recognized for our commitment to excellence and affordability.</p>
            </div>
            <div className="card">
              <h3 className="text-2xl font-bold mb-2 text-primary">Values</h3>
              <p className="text-muted">Compassion, Integrity, Excellence, and Respect form the core foundation of everything we do at Vaimar Healthcare.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
