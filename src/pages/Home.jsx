import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Terminal, Server, Cloud } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Home = () => {
  return (
    <PageTransition>
      <div className="section" style={{ minHeight: 'calc(100vh - 200px)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}
        >
          <motion.div 
            initial={{ scale: 0 }} 
            animate={{ scale: 1 }} 
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}
          >
            <div style={{ 
               width: '180px', 
               height: '180px', 
               borderRadius: '50%', 
               overflow: 'hidden',
               border: '3px solid rgba(6, 182, 212, 0.5)',
               boxShadow: '0 0 30px rgba(6, 182, 212, 0.2)',
               background: 'rgba(6, 182, 212, 0.1)'
            }}>
              <img 
                src="/profile.jpg" 
                alt="John" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = '<div style="display:flex;height:100%;align-items:center;justify-content:center;color:var(--accent-cyan)"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></div>';
                }}
              />
            </div>
          </motion.div>

          <h1 style={{ marginBottom: '1.5rem' }}>
            Designing <span className="text-gradient">Scalable</span> Cloud Infrastructure
          </h1>

          <p style={{ fontSize: '1.25rem', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
            Hi, I'm John. An IT student specializing in Cloud Computing, DevOps, and building robust backend architectures.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/projects" className="btn btn-primary">
              <Server size={20} /> View Projects
            </Link>
            <Link to="/contact" className="btn btn-outline">
              <Terminal size={20} /> Contact Me
            </Link>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid grid-3" style={{ marginTop: '5rem' }}>
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-blue)' }}>
              ☁️ Cloud Native
            </h3>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>Architecting distributed systems across AWS and Azure for maximum resilience.</p>
          </motion.div>

          <motion.div
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)' }}>
              ⚙️ DevOps
            </h3>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>Automating everything. CI/CD pipelines, containerization, and IaC are my playground.</p>
          </motion.div>

          <motion.div
            className="glass-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0 }}
          >
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-purple)' }}>
              🔒 Security First
            </h3>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>Implementing IAM roles, VPC peering, and secure deployment strategies.</p>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Home;
