import axios from "axios";
import { supabase } from "@/Services/supabase";
import { loadCatalog, type Catalog } from "@/lib/catalog";
import type { ContactMessage, Property } from "@/types/models";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

/** Turns any request failure into an Error whose message can be shown to a visitor. */
const toError = (err: unknown, fallback: string): Error => {
  if (axios.isAxiosError(err)) {
    if (err.response) return new Error(err.response.data?.message || fallback);
    if (err.request) return new Error("Network error. Please check your connection.");
  }
  return err instanceof Error ? err : new Error(fallback);
};

const authHeaders = async () => {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) throw new Error("Not authenticated");
  return { headers: { Authorization: `Bearer ${session.access_token}` } };
};

/** Live, one request to Vercel's stored copy. In development, straight from the local API. */
export const fetchCatalog = async (): Promise<Catalog> => {
  if (import.meta.env.DEV) return loadCatalog(API_BASE_URL, 5000);
  const res = await fetch("/api/listings");
  if (!res.ok) throw new Error(`The listings answered ${res.status}`);
  return res.json();
};

export const fetchIndividualProperty = async (id: string): Promise<Property> => {
  const { data } = await axios.get<Property>(`${API_BASE_URL}/properties/${id}`);
  return data;
};

/** Starts the API server if it is asleep, so it is ready by the time a form is sent. */
export const wakeApi = () => {
  fetch(API_BASE_URL.replace(/\/api$/, "/health"), { mode: "no-cors" }).catch(() => {});
};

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
