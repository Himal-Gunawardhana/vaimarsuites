import { Link } from 'react-router-dom';

const Careers = () => {
  return (
    <div className="animate-fade-in">
      <div className="page-header">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">Careers at Vaimar Healthcare</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: 'rgba(255,255,255,0.9)' }}>
            Join our team of compassionate professionals and make a difference.
          </p>
        </div>
      </div>
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">Why Work With Us?</h2>
          <p className="text-muted mb-8">
            At Vaimar Healthcare, we believe that our employees are our greatest asset. We are always looking for dedicated, compassionate, and skilled professionals to join our growing team. We offer a supportive work environment, competitive compensation, and opportunities for professional growth.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            <div className="card">
              <h4 className="font-bold mb-2 text-primary">Competitive Benefits</h4>
              <p className="text-sm text-muted">Comprehensive health coverage, retirement plans, and paid time off.</p>
            </div>
            <div className="card">
              <h4 className="font-bold mb-2 text-primary">Professional Growth</h4>
              <p className="text-sm text-muted">Ongoing training, certification support, and clear career advancement pathways.</p>
            </div>
          </div>

          <h3 className="text-2xl font-bold mb-6 mt-8">Current Openings</h3>
          <div className="flex flex-col gap-4">
            {/* Job Posting 1 */}
            <div className="card flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h4 className="text-xl font-bold">Registered Nurse (RN)</h4>
                <p className="text-sm text-muted">Full-time | Brooklyn Park, MN</p>
              </div>
              <Link to="/apply" className="btn btn-primary">Apply Now</Link>
            </div>
            {/* Job Posting 2 */}
            <div className="card flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h4 className="text-xl font-bold">Home Health Aide</h4>
                <p className="text-sm text-muted">Part-time | Brooklyn Park, MN</p>
              </div>
              <Link to="/apply" className="btn btn-primary">Apply Now</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
