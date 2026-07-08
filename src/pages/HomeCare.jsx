const HomeCare = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Home Care Services</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Compassionate assistance for independent living.
          </p>
        </div>
      </div>
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">Care in the Comfort of Your Home</h2>
          <p className="text-muted mb-4">
            Our home care services are designed to help individuals maintain their independence and quality of life while remaining in the familiar and comfortable surroundings of their own homes.
          </p>
          <p className="text-muted mb-4">
            We offer a range of services, from assistance with daily living activities to companionship and specialized care for those with Alzheimer's or dementia. Our caregivers are carefully selected, thoroughly vetted, and extensively trained to provide respectful, dignified care.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mt-8">
            <div className="card">
              <h4 className="font-bold mb-2">Personal Care</h4>
              <p className="text-sm text-muted">Assistance with bathing, grooming, dressing, and mobility to ensure safety and comfort.</p>
            </div>
            <div className="card">
              <h4 className="font-bold mb-2">Companionship</h4>
              <p className="text-sm text-muted">Engaging conversation, meaningful activities, and emotional support to prevent isolation.</p>
            </div>
            <div className="card">
              <h4 className="font-bold mb-2">Household Support</h4>
              <p className="text-sm text-muted">Light housekeeping, meal preparation, and running errands to maintain a clean and healthy environment.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeCare;
