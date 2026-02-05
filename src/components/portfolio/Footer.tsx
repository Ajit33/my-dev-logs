const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-border">
      <div className="container-portfolio">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {currentYear} Your Name. All rights reserved.</p>
          <p>Built with passion & code</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
