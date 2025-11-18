import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import AddProject from '../components/Admin/AddProject';
import AddClient from '../components/Admin/AddClient';
import ViewContacts from '../components/Admin/ViewContacts';
import ViewSubscribers from '../components/Admin/ViewSubscribers';

type TabType = 'projects' | 'clients' | 'contacts' | 'subscribers';

const AdminPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('projects');

  const tabs = [
    { id: 'projects' as TabType, label: 'Add Project' },
    { id: 'clients' as TabType, label: 'Add Client' },
    { id: 'contacts' as TabType, label: 'View Contacts' },
    { id: 'subscribers' as TabType, label: 'View Subscribers' },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Admin Header */}
      <header className="border-b bg-background">
        <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <h1 className="text-xl font-semibold">Admin Panel</h1>
          <Link
            to="/"
            className="inline-flex h-8 items-center justify-center rounded-md border border-input bg-background px-3 text-xs font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            ← Back to Site
          </Link>
        </div>
      </header>

      {/* Admin Navigation */}
      <nav className="border-b bg-background">
        <div className="container mx-auto max-w-7xl px-4 py-3">
          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex h-8 items-center justify-center rounded-md px-3 text-xs font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground shadow'
                    : 'border border-input bg-background hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Admin Content */}
      <div className="container mx-auto max-w-7xl px-4 py-6">
        {activeTab === 'projects' && <AddProject />}
        {activeTab === 'clients' && <AddClient />}
        {activeTab === 'contacts' && <ViewContacts />}
        {activeTab === 'subscribers' && <ViewSubscribers />}
      </div>
    </div>
  );
};

export default AdminPanel;