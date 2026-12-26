const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface ApiCategory {
  id: number;
  slug: string;
  name_uz: string;
  name_ru: string;
  name_en: string;
  description_uz: string | null;
  description_ru: string | null;
  description_en: string | null;
  icon: string;
  order_index: number;
  is_active: boolean;
}

export interface ApiProfessional {
  id: number;
  user_id: number;
  display_name: string;
  business_name: string | null;
  title: string;
  bio: string | null;
  category_id: number;
  experience: number;
  languages: string[];
  regions: string[];
  lat: number | null;
  lng: number | null;
  radius_km: number;
  pricing_model: string;
  starting_price: number;
  currency: string;
  rating: number;
  review_count: number;
  status: string;
  created_at: string;
}

export interface ApiUser {
  id: number;
  email: string;
  full_name: string;
  role: string;
  language: string;
  region: string | null;
  created_at: string;
}

export interface ApiToken {
  access_token: string;
  token_type: string;
  user: ApiUser;
}

export async function apiFetch<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("ustatop_token") : null;
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });
  if (!res.ok) {
    let msg = `API ${res.status}`;
    try {
      const j = await res.json();
      if (j.detail) msg = typeof j.detail === "string" ? j.detail : JSON.stringify(j.detail);
    } catch {
      const t = await res.text();
      if (t) msg = t;
    }
    throw new Error(msg);
  }
  return res.json();
}

export const api = {
  health: () => apiFetch<{ status: string }>("/api/health"),

  categories: () => apiFetch<ApiCategory[]>("/api/categories"),
  category: (slug: string) => apiFetch<ApiCategory>(`/api/categories/${slug}`),

  professionals: (params?: { q?: string; category_id?: number; region?: string }) => {
    const qs = new URLSearchParams();
    if (params?.q) qs.set("q", params.q);
    if (params?.category_id) qs.set("category_id", String(params.category_id));
    if (params?.region) qs.set("region", params.region);
    const s = qs.toString();
    return apiFetch<ApiProfessional[]>(`/api/professionals${s ? `?${s}` : ""}`);
  },
  professional: (id: number) => apiFetch<ApiProfessional>(`/api/professionals/${id}`),
  createProfessional: (payload: any) =>
    apiFetch<ApiProfessional>("/api/professionals", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  login: (email: string, password: string) =>
    apiFetch<ApiToken>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  register: (payload: any) =>
    apiFetch<ApiToken>("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  listRequests: () => apiFetch<any[]>("/api/requests"),
  createRequest: (payload: any) =>
    apiFetch<any>("/api/requests", { method: "POST", body: JSON.stringify(payload) }),
  getRequest: (id: number) => apiFetch<any>(`/api/requests/${id}`),

  listQuotes: (request_id?: number) =>
    apiFetch<any[]>(`/api/quotations${request_id ? `?request_id=${request_id}` : ""}`),
  createQuote: (payload: any) =>
    apiFetch<any>("/api/quotations", { method: "POST", body: JSON.stringify(payload) }),

  listOrders: () => apiFetch<any[]>("/api/orders"),
  acceptQuote: (quote_id: number) =>
    apiFetch<any>(`/api/orders/accept-quote/${quote_id}`, { method: "POST" }),
  getOrder: (id: number) => apiFetch<any>(`/api/orders/${id}`),
};

export function setToken(token: string) {
  if (typeof window !== "undefined") localStorage.setItem("ustatop_token", token);
}

export function clearToken() {
  if (typeof window !== "undefined") localStorage.removeItem("ustatop_token");
}
