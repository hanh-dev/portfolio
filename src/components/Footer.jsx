const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      textAlign: 'center',
      padding: '2rem',
      borderTop: '1px solid var(--glass-border)',
      marginTop: 'auto',
      color: 'var(--text-muted)'
    }}>
      <p>&copy; {currentYear} JohnCloud Portfolio. Building the future, one cloud at a time.</p>
    </footer>
  );
};

export default Footer;
