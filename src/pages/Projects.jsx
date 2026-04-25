import { motion } from 'framer-motion';
import { ExternalLink, Code as Github, Layers } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const projectsData = [
  {
    title: "Serverless Web Application",
    description: "Built a fully serverless application using AWS Lambda, API Gateway, DynamoDB, and React. Configured CI/CD using GitHub Actions for automated zero-downtime deployments.",
    tech: ["AWS Lambda", "DynamoDB", "React", "GitHub Actions"],
    github: "#",
    live: "#"
  },
  {
    title: "Kubernetes Microservices Rollout",
    description: "Deployed a microservices-based e-commerce backend on an Azure Kubernetes Service (AKS) cluster. Implemented Helm charts for package management and Prometheus for monitoring.",
    tech: ["Docker", "Kubernetes", "Azure AKS", "Helm", "Prometheus"],
    github: "#",
    live: "#"
  },
  {
    title: "Multi-Cloud Infrastructure via Terraform",
    description: "Authored Terraform scripts to provision fault-tolerant infrastructure spanning both AWS and GCP. Setup automated state management and security group configurations.",
    tech: ["Terraform", "AWS", "GCP", "Bash"],
    github: "#",
    live: "#"
  },
  {
    title: "Automated Backup Solution",
    description: "Created a Python-based cron-job utility that automatically compresses database volumes and securely transfers them to AWS S3 buckets with lifecycle management enabled.",
    tech: ["Python", "AWS S3", "Linux Cron", "Boto3"],
    github: "#",
    live: "#"
  }
];

const Projects = () => {
  return (
    <PageTransition>
      <div className="section">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>
            Cloud <span className="text-gradient">Projects</span>
          </h1>
          <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 4rem auto' }}>
            A selection of practical cloud infrastructure, DevOps pipelines, and architectural deployments I've built.
          </p>
        </motion.div>

        <div className="grid grid-2">
          {projectsData.map((project, index) => (
            <motion.div 
              key={index}
              className="glass-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <Layers size={32} color="var(--accent-purple)" />
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a href={project.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }} aria-label="GitHub Repo">
                    <Github size={20} />
                  </a>
                  <a href={project.live} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }} aria-label="Live Demo">
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
              
              <h3 style={{ fontSize: '1.5rem' }}>{project.title}</h3>
              <p style={{ flex: 1 }}>{project.description}</p>
              
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                {project.tech.map((t, i) => (
                  <span key={i} style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontFamily: 'Space Grotesk' }}>
                    {t}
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

export default Projects;
