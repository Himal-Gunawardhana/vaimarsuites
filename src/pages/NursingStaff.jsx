const NursingStaff = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Trained Nursing Staff</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Expert medical care delivered by compassionate professionals.
          </p>
        </div>
      </div>
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">Exceptional Nursing Care</h2>
          <p className="text-muted mb-4">
            Our highly trained and experienced nursing staff provides exceptional medical care tailored to your specific needs. From administering medications and wound care to managing complex medical conditions, our nurses are equipped to handle a wide range of healthcare requirements.
          </p>
          <p className="text-muted mb-4">
            We understand that receiving medical care can be stressful, which is why our nurses prioritize a compassionate, patient-centered approach. They not only provide expert clinical care but also offer emotional support and education to patients and their families.
          </p>
          <ul className="list-disc pl-6 text-muted mb-8 space-y-2 mt-4" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li>Medication management and administration</li>
            <li>Post-surgical care and monitoring</li>
            <li>Chronic disease management</li>
            <li>Wound care and dressing changes</li>
            <li>Vital signs monitoring</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default NursingStaff;
