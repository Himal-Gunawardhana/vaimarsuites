import { Link } from 'react-router-dom';
import { HeartPulse, Home as HomeIcon, ShieldCheck, ArrowRight } from 'lucide-react';

const Services = () => {
  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <div className="page-header">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Our Healthcare Services</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Comprehensive, compassionate care tailored to your unique needs.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Services we Offer</h2>
            <p className="text-muted">
              At Vaimar Healthcare, we provide a wide spectrum of healthcare services. Our highly qualified professionals are committed to ensuring your comfort and well-being.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="card flex flex-col h-full">
              <div className="mb-4" style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'inline-block' }}>
                <HeartPulse size={40} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Trained Nursing Staff</h3>
              <p className="text-muted mb-6 flex-grow">
                Our nursing team consists of licensed, experienced professionals who are passionate about patient care. From administering medications to complex medical procedures, they provide top-tier care.
              </p>
              <Link to="/services/nursing-staff" className="btn btn-primary w-full">
                Learn More
              </Link>
            </div>

            {/* Service 2 */}
            <div className="card flex flex-col h-full">
              <div className="mb-4" style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'inline-block' }}>
                <HomeIcon size={40} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Home Care Services</h3>
              <p className="text-muted mb-6 flex-grow">
                We bring quality healthcare to the comfort of your home. Our home care services include assistance with daily living activities, companionship, and specialized therapeutic care.
              </p>
              <Link to="/services/home-care" className="btn btn-primary w-full">
                Learn More
              </Link>
            </div>

            {/* Service 3 */}
            <div className="card flex flex-col h-full">
              <div className="mb-4" style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'inline-block' }}>
                <ShieldCheck size={40} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Medical Housing</h3>
              <p className="text-muted mb-6 flex-grow">
                Our medical housing facilities are designed to provide a safe, accessible, and healing environment. Equipped with modern amenities, they ensure a comfortable stay during recovery.
              </p>
              <Link to="/services/medical-housing" className="btn btn-primary w-full">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="section bg-slate-50 text-center">
        <div className="container">
          <h2 className="text-3xl font-bold mb-4">Need Help Choosing a Service?</h2>
          <p className="text-muted mb-8 max-w-2xl mx-auto">
            Our care coordinators are available to discuss your specific needs and recommend the best healthcare plan for you or your loved ones.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Contact a Coordinator
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
