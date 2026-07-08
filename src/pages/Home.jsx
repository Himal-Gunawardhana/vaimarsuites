import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, HeartPulse, Home as HomeIcon } from 'lucide-react';

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="hero">
        <div className="container flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/2 animate-slide-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
              QUALITY HOME HEALTHCARE SERVICES AT OUR SUITES!
            </h1>
            <p className="text-lg text-muted mb-8">
              Excellent quality healthcare services in order to allow our valued clients to live their best life!
            </p>
            <div className="flex gap-4">
              <Link to="/services" className="btn btn-primary">
                Explore Services
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Contact Us
              </Link>
            </div>
          </div>
          <div className="md:w-1/2 animate-slide-up delay-200">
            <img src="/images/hero.png" alt="Compassionate home healthcare" className="w-full h-auto object-cover rounded-xl shadow-2xl border-4 border-white" />
          </div>
        </div>
      </section>

      {/* About Overview */}
      <section className="section bg-white">
        <div className="container grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Vaimar Healthcare</h2>
            <h3 className="text-xl text-secondary mb-4">Revolutionizing Healthcare through compassionate service</h3>
            <p className="text-muted mb-4">
              At Vaimar Healthcare, our team consists of compassionate experienced professionals dedicated towards providing excellent quality healthcare services to our valued clientele. We truly believe in establishing a comfortable family atmosphere, in order to make our clients as comfortable as possible within our care.
            </p>
            <Link to="/about" className="text-primary font-semibold flex items-center gap-2 hover:text-secondary transition-colors">
              Read more about us <ArrowRight size={18} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="card text-center" style={{ padding: '1.5rem' }}>
              <HeartPulse size={40} className="text-primary mx-auto mb-2" />
              <h4 className="font-bold">Compassionate Care</h4>
            </div>
            <div className="card text-center mt-8" style={{ padding: '1.5rem' }}>
              <ShieldCheck size={40} className="text-primary mx-auto mb-2" />
              <h4 className="font-bold">Trusted Staff</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="section bg-slate-50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold mb-4">Services we Offer</h2>
            <p className="text-muted">Our Customers Mean the World to Us. We provide a range of services designed to meet your specific healthcare needs.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="card flex flex-col h-full">
              <div className="mb-4" style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'inline-block' }}>
                <HeartPulse size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Trained Nursing Staff</h3>
              <p className="text-muted mb-4 flex-grow">Our highly trained and experienced nursing staff provide exceptional medical care tailored to your specific needs.</p>
              <Link to="/services/nursing-staff" className="text-primary font-semibold flex items-center gap-1 hover:text-secondary">
                Learn More <ArrowRight size={16} />
              </Link>
            </div>

            {/* Service 2 */}
            <div className="card flex flex-col h-full">
              <div className="mb-4" style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'inline-block' }}>
                <HomeIcon size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Home Care Services</h3>
              <p className="text-muted mb-4 flex-grow">Compassionate assistance with daily activities, ensuring comfort and independence in your own home.</p>
              <Link to="/services/home-care" className="text-primary font-semibold flex items-center gap-1 hover:text-secondary">
                Learn More <ArrowRight size={16} />
              </Link>
            </div>

            {/* Service 3 */}
            <div className="card flex flex-col h-full">
              <div className="mb-4" style={{ backgroundColor: 'var(--color-bg)', padding: '1rem', borderRadius: 'var(--radius-md)', display: 'inline-block' }}>
                <ShieldCheck size={32} className="text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Medical Housing</h3>
              <p className="text-muted mb-4 flex-grow">Comfortable, safe, and fully equipped medical housing options for short or long-term recovery needs.</p>
              <Link to="/services/medical-housing" className="text-primary font-semibold flex items-center gap-1 hover:text-secondary">
                Learn More <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Factors */}
      <section className="section bg-primary text-white">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'white' }}>WE ACCEPT ALL FORMS OF INSURANCE</h2>
            <p className="mb-6" style={{ color: 'rgba(255,255,255,0.9)' }}>
              In order to facilitate our customers to the fullest extent, we've ensured that you can avail excellent quality healthcare services by utilizing any type of insurance!
            </p>
            <Link to="/contact" className="btn" style={{ backgroundColor: 'white', color: 'var(--color-primary)' }}>
              Verify Your Insurance
            </Link>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: 'white' }}>RECOMMEND US TO FRIENDS AND FAMILY</h2>
            <p className="mb-6" style={{ color: 'rgba(255,255,255,0.9)' }}>
              Over the years we've been very fortunate to serve and help numerous clients by providing quality healthcare facilities. The primary aim of our business is to help customers get excellent quality healthcare at very affordable pricing. If you're one of our customers and are satisfied with our services, recommend us to someone who needs them! Help us help more people!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
