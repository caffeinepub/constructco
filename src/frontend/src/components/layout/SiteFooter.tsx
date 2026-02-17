import { Link } from '@tanstack/react-router';
import { SiFacebook, SiX, SiLinkedin, SiInstagram } from 'react-icons/si';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-footer text-footer-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="space-y-4">
            <img
              src="/assets/generated/construction-logo.dim_512x256.png"
              alt="ConstructCo"
              className="h-10 w-auto"
            />
            <p className="text-sm text-muted-foreground">
              Building excellence since 1984. We deliver quality construction solutions for residential and commercial projects.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-accent"
                aria-label="Facebook"
              >
                <SiFacebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-accent"
                aria-label="Twitter"
              >
                <SiX className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-accent"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-accent"
                aria-label="Instagram"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                Home
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                About Us
              </Link>
              <Link to="/services" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                Services
              </Link>
              <Link to="/projects" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                Projects
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                Contact Us
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Our Services</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/services" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                Residential Construction
              </Link>
              <Link to="/services" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                Commercial Building
              </Link>
              <Link to="/services" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                Renovation & Remodeling
              </Link>
              <Link to="/services" className="text-sm text-muted-foreground transition-colors hover:text-accent">
                Consulting Services
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-accent" />
                <div className="text-sm text-muted-foreground">
                  <p>(123) 456-7890</p>
                  <p>(123) 456-7891</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-accent" />
                <a
                  href="mailto:info@constructco.com"
                  className="text-sm text-muted-foreground transition-colors hover:text-accent"
                >
                  info@constructco.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                <p className="text-sm text-muted-foreground">
                  123 Construction Ave<br />
                  Building City, BC 12345
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            © {currentYear} ConstructCo. All rights reserved. | Built with ❤️ using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                typeof window !== 'undefined' ? window.location.hostname : 'constructco'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent transition-colors hover:text-accent/80"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
