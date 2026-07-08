import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Locations = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Our Locations</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Find a Vaimar Healthcare facility near you.
          </p>
        </div>
      </div>
      <section className="section">
        <div className="container max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card h-full">
              <h2 className="text-2xl font-bold mb-6 text-primary">Main Office</h2>
              
              <div className="flex flex-col gap-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded text-primary" style={{ backgroundColor: 'var(--color-bg)' }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Address</h4>
                    <p className="text-muted text-sm">6050 68th Avenue<br />Brooklyn Park. 55429, US</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded text-primary" style={{ backgroundColor: 'var(--color-bg)' }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Contact Details</h4>
                    <p className="text-muted text-sm">Phone: 952-769-9450<br />Fax: 763-521-4223</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded text-primary" style={{ backgroundColor: 'var(--color-bg)' }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <p className="text-muted text-sm">vdm.vaimar@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 p-2 rounded text-primary" style={{ backgroundColor: 'var(--color-bg)' }}>
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold">Operating Hours</h4>
                    <p className="text-muted text-sm">Monday - Friday: 8:00 AM - 5:00 PM<br />Weekend: On-call emergency services</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="card h-full flex flex-col">
               <h2 className="text-2xl font-bold mb-4 text-primary">Map Area</h2>
               <img src="/images/map.png" alt="Map Location" className="w-full h-full object-cover rounded-xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Locations;
