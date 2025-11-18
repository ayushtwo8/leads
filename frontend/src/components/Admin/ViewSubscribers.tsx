import React, { useState, useEffect } from 'react';
import { subscriberAPI } from '../../services/api';
import type { Subscriber } from '../../types';

const ViewSubscribers: React.FC = () => {
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchSubscribers();
  }, []);

  const fetchSubscribers = async (): Promise<void> => {
    try {
      const response = await subscriberAPI.getAll();
      setSubscribers(response.data.data);
    } catch (error) {
      console.error('Error fetching subscribers:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card shadow-sm">
      <div className="border-b p-6">
        <h2 className="text-xl font-semibold">Newsletter Subscribers</h2>
      </div>
      {subscribers.length === 0 ? (
        <div className="p-8 text-center text-sm text-muted-foreground">
          No subscribers yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b bg-muted/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Email
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Subscribed Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {subscribers.map((subscriber) => (
                <tr key={subscriber._id} className="hover:bg-muted/50">
                  <td className="px-4 py-3 text-sm">{subscriber.email}</td>
                  <td className="px-4 py-3 text-sm">
                    {new Date(subscriber.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ViewSubscribers;