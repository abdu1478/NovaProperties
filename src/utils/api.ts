import axios from "axios";
import { supabase } from "@/Services/supabase";
import type { Agent, ContactMessage, Property, Testimonial } from "@/types/models";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/** Turns any request failure into an Error whose message can be shown to a visitor. */
const toError = (err: unknown, fallback: string): Error => {
  if (axios.isAxiosError(err)) {
    if (err.response) return new Error(err.response.data?.message || fallback);
    if (err.request) return new Error("Network error. Please check your connection.");
  }
  return err instanceof Error ? err : new Error(fallback);
};

// A sleeping server can take a minute to answer, so the page stops waiting before that.
const TIMEOUT = 20_000;

const get = async <T>(path: string, fallback: string): Promise<T> => {
  try {
    const { data } = await axios.get<T>(`${API_BASE_URL}${path}`, { timeout: TIMEOUT });
    return data;
  } catch (err) {
    throw toError(err, fallback);
  }
};

const authHeaders = async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error("Not authenticated");
  return { headers: { Authorization: `Bearer ${session.access_token}` } };
};

// The API returns 14 listings unless asked for more, and 50 at most.
export const fetchAllProperties = () =>
  get<{ data: Property[]; total: number }>("/properties?limit=50", "Listings could not be loaded.");

export const fetchIndividualProperty = (id: string) =>
  get<Property>(`/properties/${id}`, "This listing could not be loaded.");

export const fetchAgents = () => get<Agent[]>("/agents", "Agents could not be loaded.");

export const fetchAgentById = (id: string) =>
  get<Agent>(`/agents/${id}`, "This agent could not be loaded.");

export const fetchTestimonials = () =>
  get<Testimonial[]>("/testimonials", "Reviews could not be loaded.");

export const fetchFavouriteProperties = async (): Promise<Property[]> => {
  const { data } = await axios.get(`${API_BASE_URL}/users/favourites`, await authHeaders());
  return data;
};

export const setFavouriteProperty = async (propertyId: string): Promise<Property[]> => {
  const { data } = await axios.post(
    `${API_BASE_URL}/users/favourites`,
    { propertyId },
    await authHeaders(),
  );
  return data.favourites;
};

export const deleteFavouriteProperty = async (propertyId: string): Promise<Property[]> => {
  const { data } = await axios.delete(
    `${API_BASE_URL}/users/favourites/${propertyId}`,
    await authHeaders(),
  );
  return data.favourites;
};

export const submitUserMessage = async (message: ContactMessage) => {
  try {
    const { data } = await axios.post(`${API_BASE_URL}/contact`, message);
    return data;
  } catch (err) {
    throw toError(err, "Your message could not be sent. Please try again.");
  }
};
