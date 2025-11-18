export interface Project {
  _id: string;
  name: string;
  description: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface Client {
  _id: string;
  name: string;
  description: string;
  designation: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export interface Contact {
  _id: string;
  fullName: string;
  email: string;
  mobile: string;
  city: string;
  createdAt: string;
  updatedAt: string;
}

export interface Subscriber {
  _id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  mobile: string;
  city: string;
}

export interface SubscriberFormData {
  email: string;
}