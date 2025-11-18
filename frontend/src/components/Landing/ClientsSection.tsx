import React, { useState, useEffect } from 'react';
import { clientAPI } from '../../services/api';
import type { Client } from '../../types';

const ClientsSection: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchClients();
  }, []);

  
  const fetchClients = async (): Promise<void> => {
    try {
      const response = await clientAPI.getAll();
      setClients(response.data.data);
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoading(false);
    }
  };

    if (loading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <section className="bg-muted/30 py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-3xl font-semibold tracking-tight text-foreground">
          Happy Clients
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clients.map((client) => (
            <div
              key={client._id}
              className="rounded-lg border bg-card p-6 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 flex justify-center">
                <img 
                  // Cloudinary URLs are complete - no need to prepend API URL
                  src={client.image} 
                  alt={client.name}
                  className="h-16 w-16 rounded-full object-cover ring-2 ring-border"
                />
              </div>
              <p className="mb-4 text-sm text-muted-foreground italic">
                "{client.description}"
              </p>
              <h4 className="font-medium text-foreground">{client.name}</h4>
              <p className="text-xs text-muted-foreground">{client.designation}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;