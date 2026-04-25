import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';

const skillsData = [
  { category: "Cloud Platforms", items: ["AWS (EC2, S3, RDS, Lambda, VPC)", "Microsoft Azure", "Google Cloud Platform"] },
  { category: "DevOps & Containers", items: ["Docker", "Kubernetes", "GitHub Actions", "Jenkins", "Terraform (IaC)"] },
  { category: "Operating Systems", items: ["Linux (Ubuntu, CentOS)", "Windows Server", "Bash/Shell Scripting"] },
  { category: "Development", items: ["Python", "Node.js", "React.js", "Git", "RESTful APIs"] },
  { category: "Networking & Security", items: ["TCP/IP", "DNS", "Load Balancing", "IAM", "Firewalls"] },
];

const Skills = () => {
  return (
    <PageTransition>
      <div className="section">
        <h1 style={{ textAlign: 'center', marginBottom: '4rem' }}>
          Technical <span className="text-gradient">Skills</span>
        </h1>

        <div className="grid grid-2">
          {skillsData.map((skillGroup, index) => (
            <motion.div 
              key={index}
              className="glass-card"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.75rem', marginBottom: '1.5rem', color: 'var(--accent-cyan)' }}>
                {skillGroup.category}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                {skillGroup.items.map((item, i) => (
                  <span 
                    key={i} 
                    style={{ 
                      background: 'rgba(59, 130, 246, 0.1)', 
                      border: '1px solid rgba(59, 130, 246, 0.2)',
                      padding: '0.5rem 1rem', 
                      borderRadius: '999px',
                      fontSize: '0.9rem',
                      color: 'var(--text-main)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.background = 'rgba(59, 130, 246, 0.2)';
                      e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.5)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
                      e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.2)';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default Skills;
