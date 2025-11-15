const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2">Innovtrix</h3>
          <p className="text-sm opacity-90 mb-4">
            Transforming Ideas into Intelligent Solutions
          </p>
          <p className="text-xs opacity-75">
            © {new Date().getFullYear()} Innovtrix. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
