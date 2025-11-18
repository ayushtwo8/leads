// ========================================
// src/components/Landing/AboutUs.tsx
// About Us Section with Image Grid
// ========================================
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        
        {/* Section Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-semibold text-foreground">
            About Us
          </h2>
          <div className="mx-auto mt-2 h-1 w-20 bg-primary"></div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2 items-center">
          
          {/* Left Side - Images Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img
                src="/images/about-1.svg"
                alt="Our Team"
                className="w-full rounded-lg object-cover shadow-md h-48"
              />
              <img
                src="/images/about-2.svg"
                alt="Office"
                className="w-full rounded-lg object-cover shadow-md h-64"
              />
            </div>
            <div className="space-y-4 pt-8">
              <img
                src="/images/about-3.svg"
                alt="Meeting"
                className="w-full rounded-lg object-cover shadow-md h-64"
              />
              <img
                src="/images/about-4.svg"
                alt="Collaboration"
                className="w-full rounded-lg object-cover shadow-md h-48"
              />
            </div>
          </div>

          {/* Right Side - Text Content */}
          <div className="space-y-6">
            <p className="text-muted-foreground leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
              tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim 
              veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea 
              commodo consequat.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum 
              dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non 
              proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <button className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90">
              Learn More
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;