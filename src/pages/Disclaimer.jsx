const Disclaimer = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header" style={{ padding: '3rem 0' }}>
        <div className="container">
          <h1 className="text-3xl font-bold mb-2">Disclaimer</h1>
        </div>
      </div>
      <section className="section">
        <div className="container max-w-4xl text-muted">
          <h2 className="text-2xl font-bold mb-4 text-primary">1. General Information</h2>
          <p className="mb-6">All information provided on the Vaimar Healthcare website is provided "as is" without warranty of any kind. We make no representations or warranties, express or implied, regarding the accuracy, completeness, or reliability of the information.</p>

          <h2 className="text-2xl font-bold mb-4 text-primary">2. No Patient-Provider Relationship</h2>
          <p className="mb-6">Use of this website does not create a patient-provider relationship between you and Vaimar Healthcare. Communications via this website or email do not constitute a patient-provider relationship and are not secure for transmitting confidential medical information.</p>

          <h2 className="text-2xl font-bold mb-4 text-primary">3. External Links</h2>
          <p className="mb-6">Our website may contain links to external websites that are not provided or maintained by or in any way affiliated with Vaimar Healthcare. Please note that we do not guarantee the accuracy, relevance, timeliness, or completeness of any information on these external websites.</p>
          
          <p className="text-sm">Last updated: {new Date().toLocaleDateString()}</p>
        </div>
      </section>
    </div>
  );
};

export default Disclaimer;
