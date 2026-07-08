const MedicalHousing = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Medical Housing</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Safe, accessible, and comfortable environments for recovery.
          </p>
        </div>
      </div>
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">A Healing Environment</h2>
          <p className="text-muted mb-4">
            Vaimar Healthcare provides specialized medical housing options for individuals who require a safe, accessible, and supportive environment during their recovery or for long-term care needs.
          </p>
          <p className="text-muted mb-4">
            Our suites are thoughtfully designed to accommodate various medical needs, featuring wheelchair accessibility, modified bathrooms, and emergency response systems. We aim to create a space that feels like home while providing the necessary infrastructure for comprehensive healthcare support.
          </p>
          <div className="bg-slate-50 p-6 rounded-lg mt-8 border" style={{ borderColor: 'var(--color-border)' }}>
            <h3 className="text-xl font-bold mb-4">Features of Our Suites</h3>
            <ul className="grid md:grid-cols-2 gap-4 text-muted">
              <li className="flex items-center gap-2">✓ Fully accessible layouts</li>
              <li className="flex items-center gap-2">✓ 24/7 on-call support</li>
              <li className="flex items-center gap-2">✓ Modern amenities and furnishings</li>
              <li className="flex items-center gap-2">✓ Nutritious meal plans available</li>
              <li className="flex items-center gap-2">✓ Coordination with medical transport</li>
              <li className="flex items-center gap-2">✓ Community social areas</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MedicalHousing;
