import React, { useState, type FormEvent, type ChangeEvent } from 'react';
import { clientAPI } from '../../services/api';

interface ClientFormData {
  name: string;
  description: string;
  designation: string;
  image: File | null;
}

const AddClient: React.FC = () => {
  const [formData, setFormData] = useState<ClientFormData>({
    name: '',
    description: '',
    designation: '',
    image: null
  });
  const [message, setMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    if (e.target instanceof HTMLInputElement && e.target.type === 'file') {
      const files = e.target.files;
      setFormData({ ...formData, image: files ? files[0] : null });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    const data = new FormData();
    data.append('name', formData.name);
    data.append('description', formData.description);
    data.append('designation', formData.designation);
    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      await clientAPI.add(data);
      setMessage('Client added successfully!');
      setFormData({ name: '', description: '', designation: '', image: null });
      (e.target as HTMLFormElement).reset();
    } catch (error) {
      console.error(error)
      setMessage('Error adding client');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-lg border bg-card p-6 shadow-sm">
      <h2 className="mb-6 border-b pb-3 text-xl font-semibold">Add New Client</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Client Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter client name"
            value={formData.name}
            onChange={handleChange}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <textarea
            name="description"
            placeholder="Enter client testimonial"
            value={formData.description}
            onChange={handleChange}
            rows={3}
            className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring resize-none"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Designation</label>
          <input
            type="text"
            name="designation"
            placeholder="e.g., CEO, Designer"
            value={formData.designation}
            onChange={handleChange}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Client Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
            onChange={handleChange}
            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50"
        >
          {isSubmitting ? 'Adding...' : 'Add Client'}
        </button>
      </form>
      {message && (
        <div className="mt-4 rounded-md border bg-muted/50 p-3 text-sm">
          {message}
        </div>
      )}
    </div>
  );
};

export default AddClient;