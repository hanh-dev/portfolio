import { motion } from 'framer-motion';
import { BookOpen, Award, Terminal } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const About = () => {
  return (
    <PageTransition>
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 style={{ textAlign: 'center', marginBottom: '4rem' }}>
            About <span className="text-gradient">Me</span>
          </h1>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>
            
            {/* Story Section */}
            <div className="glass-card">
              <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Terminal size={28} color="var(--accent-cyan)" /> My Journey
              </h2>
              <p>
                I am a final-year Information Technology student with a deep passion for cloud computing and infrastructure as code. My journey started with building local backend APIs and quickly escalated to deploying global, resilient architectures on public clouds.
              </p>
              <p style={{ marginBottom: 0 }}>
                I believe in automating the mundane, securing what matters, and continuously learning in an ever-evolving tech landscape. When I'm not configuring Kubernetes clusters, you can find me reading up on the latest CNCF landscape tools.
              </p>
            </div>

            {/* Education & Certs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <BookOpen size={24} color="var(--accent-blue)" /> Education
                </h3>
                <div>
                  <h4 style={{ marginBottom: '0.25rem', color: 'var(--text-main)' }}>Bachelor of Science in Information Technology</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--accent-cyan)', marginBottom: '0.5rem' }}>University of Technology • 2021 - Present</p>
                  <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>Focusing on Distributed Systems, Cloud Computing, and Network Security.</p>
                </div>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                  <Award size={24} color="var(--accent-purple)" /> Certifications
                </h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <li style={{ paddingLeft: '1.5rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, top: '4px', color: 'var(--accent-purple)' }}>★</span>
                    <strong>AWS Certified Solutions Architect – Associate</strong>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Achieved in 2023</div>
                  </li>
                  <li style={{ paddingLeft: '1.5rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', left: 0, top: '4px', color: 'var(--accent-cyan)' }}>★</span>
                    <strong>Microsoft Certified: Azure Fundamentals</strong>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Achieved in 2022</div>
                  </li>
                </ul>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default About;
