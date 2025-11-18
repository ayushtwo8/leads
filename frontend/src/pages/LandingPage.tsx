import React from 'react';
import ProjectsSection from '../components/Landing/ProjectsSection';
import Newsletter from '../components/Landing/Newsletter';
import { Link } from 'react-router-dom';
import ClientsSection from '../components/Landing/ClientsSection';
import HeroSection from '../components/Landing/HeroSection';
import WhyChooseUs from '../components/Landing/WhyChooseUs';
import AboutUs from '../components/Landing/AboutUs';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
          <h1 className="text-lg font-semibold">Portfolio</h1>
          <Link
            to="/admin"
            className="inline-flex h-8 items-center justify-center rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
          >
            Admin Panel
          </Link>
        </div>
      </nav>

      {/* Hero Section with Consultation Form */}
      <HeroSection />

      {/* Why Choose Us Section */}
      <WhyChooseUs />

      {/* About Us Section */}
      <AboutUs />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Happy Clients Section */}
      <ClientsSection />

      {/* Newsletter */}
      <Newsletter />

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            
            {/* About */}
            <div>
              <h3 className="mb-4 text-sm font-semibold">About</h3>
              <p className="text-xs text-muted-foreground">
                We provide expert consultation, design, and marketing services to transform your business.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">About</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Projects</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="mb-4 text-sm font-semibold">Services</h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>Consultation</li>
                <li>Design</li>
                <li>Marketing</li>
                <li>Development</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-4 text-sm font-semibold">Contact</h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li>Email: info@portfolio.com</li>
                <li>Phone: +1 234 567 8900</li>
                <li>Address: 123 Street, City</li>
              </ul>
            </div>

          </div>

          {/* Copyright */}
          <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
            <p>&copy; 2024 Portfolio. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;