import React, { useState, type FormEvent, type ChangeEvent } from 'react';
import { subscriberAPI } from '../../services/api';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await subscriberAPI.subscribe({ email });
      setMessage('Successfully subscribed!');
      setEmail('');
    } catch (error: any) {
      setMessage(error.response?.data?.message || 'Error subscribing');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-muted/30 py-16 px-4">
      <div className="container mx-auto max-w-xl text-center">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight text-foreground">
          Subscribe to Newsletter
        </h2>
        <p className="mb-6 text-sm text-muted-foreground">
          Get the latest updates delivered to your inbox
        </p>
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
            className="flex h-9 flex-1 rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50"
          >
            {isSubmitting ? 'Subscribing...' : 'Subscribe'}
          </button>
        </form>
        {message && (
          <div className="mt-4 rounded-md border border-border bg-background p-2 text-sm">
            {message}
          </div>
        )}
      </div>
    </section>
  );
};

export default Newsletter;