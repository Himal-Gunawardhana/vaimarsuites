import { MapPin, Phone, Mail, Printer } from 'lucide-react';

const Contact = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Get in touch with our team for any inquiries or to schedule a consultation.
          </p>
        </div>
      </div>

      <section className="section">
        <div className="container grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
            <p className="text-muted mb-8">
              We are here to answer any questions you may have about our healthcare services. Reach out to us and we'll respond as soon as we can.
            </p>

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-primary" style={{ backgroundColor: 'var(--color-bg)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Main Office</h4>
                  <p className="text-muted">6050 68th Avenue<br />Brooklyn Park. 55429, US</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-primary" style={{ backgroundColor: 'var(--color-bg)' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Phone</h4>
                  <p className="text-muted">952-769-9450</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-primary" style={{ backgroundColor: 'var(--color-bg)' }}>
                  <Printer size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Fax</h4>
                  <p className="text-muted">763-521-4223<br />763-208-0690</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-primary" style={{ backgroundColor: 'var(--color-bg)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Email</h4>
                  <p className="text-muted">vdm.vaimar@gmail.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card">
            <h3 className="text-2xl font-bold mb-6">Send us a Message</h3>
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">First Name</label>
                  <input type="text" className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)' }} placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Last Name</label>
                  <input type="text" className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)' }} placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Email</label>
                <input type="email" className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)' }} placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Subject</label>
                <input type="text" className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)' }} placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Message</label>
                <textarea className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)', minHeight: '120px' }} placeholder="Your message here..."></textarea>
              </div>
              <button type="submit" className="btn btn-primary mt-2">Send Message</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
