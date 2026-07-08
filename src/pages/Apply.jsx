const Apply = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Apply Now</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Take the first step towards a rewarding career with Vaimar Healthcare.
          </p>
        </div>
      </div>
      <section className="section">
        <div className="container max-w-3xl">
          <div className="card">
            <h2 className="text-2xl font-bold mb-6">Application Form</h2>
            <form className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">First Name</label>
                  <input type="text" className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)' }} required />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Last Name</label>
                  <input type="text" className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)' }} required />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-1">Email</label>
                  <input type="email" className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)' }} required />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-1">Phone Number</label>
                  <input type="tel" className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)' }} required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Position Applying For</label>
                <select className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)', backgroundColor: 'white' }}>
                  <option>Registered Nurse (RN)</option>
                  <option>Licensed Practical Nurse (LPN)</option>
                  <option>Home Health Aide</option>
                  <option>Administrative Staff</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Resume / CV</label>
                <input type="file" className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)' }} accept=".pdf,.doc,.docx" />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1">Cover Letter (Optional)</label>
                <textarea className="w-full p-2 border rounded" style={{ borderColor: 'var(--color-border)', minHeight: '100px' }}></textarea>
              </div>

              <button type="submit" className="btn btn-primary mt-4 w-full">Submit Application</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Apply;
