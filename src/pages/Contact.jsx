import { motion } from 'framer-motion';
import { Mail, MapPin, Briefcase as Linkedin, Code as Github } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const Contact = () => {
  return (
    <PageTransition>
      <div className="section" style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <h1>Let's <span className="text-gradient">Connect</span></h1>
          <p>I'm currently open for junior roles and internship opportunities in Cloud & DevOps.</p>
        </motion.div>

        <div className="grid grid-2" style={{ maxWidth: '900px', margin: '0 auto' }}>

          {/* Contact Info */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 style={{ marginBottom: '2rem' }}>Contact Information</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '50%', color: 'var(--accent-blue)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Email</h4>
                  <p style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.1rem' }}>hanh@gmail.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '0.75rem', background: 'rgba(6, 182, 212, 0.1)', borderRadius: '50%', color: 'var(--accent-cyan)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Location</h4>
                  <p style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.1rem' }}>Remote / Tech City</p>
                </div>
              </div>
            </div>

            <h3 style={{ marginTop: '3rem', marginBottom: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.5rem' }}>Social Profiles</h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                <Linkedin size={20} /> LinkedIn
              </a>
              <a href="#" className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                <Github size={20} /> GitHub
              </a>
            </div>
          </motion.div>

          {/* Contact Form Placeholder */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 style={{ marginBottom: '2rem' }}>Send a Message</h2>
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Name</label>
                <input type="text" placeholder="John Doe" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'var(--text-main)', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Email</label>
                <input type="email" placeholder="john@example.com" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'var(--text-main)', outline: 'none' }} />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Message</label>
                <textarea rows="4" placeholder="How can I help you?" style={{ width: '100%', padding: '0.75rem 1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', color: 'var(--text-main)', outline: 'none', resize: 'vertical' }}></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
            </form>
          </motion.div>

        </div>
      </div>
    </PageTransition>
  );
};

export default Contact;
