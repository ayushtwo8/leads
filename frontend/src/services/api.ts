import axios, { type AxiosResponse } from "axios";
import type { ApiResponse, Client, Contact, ContactFormData, Project, Subscriber, SubscriberFormData } from "../types";

const API_URL = import.meta.env.VITE_BASE_URL;

const api = axios.create({
    baseURL: `${API_URL}/api/v1`
});
console.log("Axios baseURL:", api.defaults.baseURL);
// project api
export const projectAPI = {
  getAll: (): Promise<AxiosResponse<ApiResponse<Project[]>>> => 
    api.get<ApiResponse<Project[]>>('/projects'),
  
  add: (formData: FormData): Promise<AxiosResponse<ApiResponse<Project>>> => 
    api.post<ApiResponse<Project>>('/projects', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
};

// client API
export const clientAPI = {
  getAll: (): Promise<AxiosResponse<ApiResponse<Client[]>>> => 
    api.get<ApiResponse<Client[]>>('/clients'),
  
  add: (formData: FormData): Promise<AxiosResponse<ApiResponse<Client>>> => 
    api.post<ApiResponse<Client>>('/clients', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
};

// contact API
export const contactAPI = {
  getAll: (): Promise<AxiosResponse<ApiResponse<Contact[]>>> => 
    api.get<ApiResponse<Contact[]>>('/contacts'),
  
  submit: (data: ContactFormData): Promise<AxiosResponse<ApiResponse<Contact>>> => 
    api.post<ApiResponse<Contact>>('/contacts', data)
};

// subscriber API
export const subscriberAPI = {
  getAll: (): Promise<AxiosResponse<ApiResponse<Subscriber[]>>> => 
    api.get<ApiResponse<Subscriber[]>>('/subscribers'),
  
  subscribe: (data: SubscriberFormData): Promise<AxiosResponse<ApiResponse<Subscriber>>> => 
    api.post<ApiResponse<Subscriber>>('/subscribers', data)
};

export default api;