// ========================================
// src/components/Landing/HeroSection.tsx
// Clean & Minimal - Consistent Typography
// ========================================
import React, { useState, type FormEvent, type ChangeEvent } from 'react';
import { contactAPI } from '../../services/api';

const HeroSection: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    city: ''
  });
  const [message, setMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await contactAPI.submit(formData);
      setMessage('Thank you! We will contact you soon.');
      setFormData({ fullName: '', email: '', mobile: '', city: '' });
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
        console.log(error);
      setMessage('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden min-h-[500px] lg:min-h-[600px]">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url(/images/hero-bg.svg)',
          backgroundPosition: 'center center'
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-slate-900/30"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          
          {/* Left Column - Heading */}
          <div className="space-y-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                Consultation,
              </h1>
              <h1 className="text-3xl font-semibold text-white sm:text-4xl lg:text-5xl">
                Design,
              </h1>
              <h1 className="text-3xl font-semibold text-orange-500 sm:text-4xl lg:text-5xl">
                & Marketing
              </h1>
            </div>
            <p className="text-sm text-slate-200 max-w-lg sm:text-base">
              Transform your business with our expert consultation and innovative solutions.
            </p>
          </div>

          {/* Right Column - Form Card */}
          <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
            <div className="rounded-lg bg-slate-800/95 backdrop-blur-sm p-6 shadow-lg border border-slate-700/50">
              
              {/* Form Header */}
              <div className="mb-5 text-center">
                <h2 className="text-lg font-semibold text-white sm:text-xl">
                  Get a Free Consultation
                </h2>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full rounded-md bg-slate-700/70 border border-slate-600/50 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full rounded-md bg-slate-700/70 border border-slate-600/50 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors"
                  required
                />

                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="w-full rounded-md bg-slate-700/70 border border-slate-600/50 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors"
                  required
                />

                <input
                  type="text"
                  name="city"
                  placeholder="Area, City"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full rounded-md bg-slate-700/70 border border-slate-600/50 px-3 py-2 text-sm text-white placeholder:text-slate-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-colors"
                  required
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-md bg-orange-500 px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 focus:ring-offset-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting...' : 'Get Quick Quote'}
                </button>
              </form>

              {/* Success/Error Message */}
              {message && (
                <div className="mt-3 rounded-md bg-green-500/20 border border-green-500/50 p-2 text-center text-xs text-green-300">
                  {message}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;