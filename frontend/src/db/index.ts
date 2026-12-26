import Dexie, { Table } from "dexie";

export interface Professional {
  id: string;
  name: string;
  businessName?: string;
  title: string;
  bio: string;
  avatar?: string;
  cover?: string;
  categoryId: string;
  specializations: string[];
  experience: number;
  languages: string[];
  regions: string[];
  location: { lat: number; lng: number; label: string };
  radiusKm: number;
  pricingModel: string;
  startingPrice: number;
  currency: string;
  rating: number;
  reviewCount: number;
  status: "draft" | "published" | "paused" | "archived";
  createdAt: number;
  updatedAt: number;
}

export interface Category {
  id: string;
  slug: string;
  name: { uz: string; ru: string; en: string };
  icon: string;
  description: { uz: string; ru: string; en: string };
  order: number;
}

export interface Service {
  id: string;
  professionalId: string;
  categoryId: string;
  title: { uz: string; ru: string; en: string };
  description: { uz: string; ru: string; en: string };
  pricingModel: string;
  price: number;
  maxPrice?: number;
  currency: string;
  unit: string;
  duration: number;
  active: boolean;
}

export interface ServiceRequest {
  id: string;
  customerId: string;
  categoryId: string;
  serviceId?: string;
  description: string;
  region: string;
  district: string;
  budgetMin?: number;
  budgetMax?: number;
  preferredDate?: string;
  status: "draft" | "submitted" | "quotes_received" | "accepted" | "ordered" | "cancelled";
  createdAt: number;
  updatedAt: number;
}

export interface Quotation {
  id: string;
  requestId: string;
  professionalId: string;
  items: { description: string; qty: number; unitPrice: number }[];
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  currency: string;
  duration: number;
  proposedDate: string;
  validUntil: string;
  terms: string;
  status: "draft" | "submitted" | "accepted" | "declined" | "withdrawn";
  createdAt: number;
}

export interface Order {
  id: string;
  requestId: string;
  quoteId: string;
  customerId: string;
  professionalId: string;
  amount: number;
  currency: string;
  scheduledAt: number;
  status: "requested" | "confirmed" | "scheduled" | "in_progress" | "completed" | "cancelled";
  createdAt: number;
  completedAt?: number;
}

export interface Review {
  id: string;
  orderId: string;
  customerId: string;
  professionalId: string;
  rating: number;
  text: string;
  createdAt: number;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  createdAt: number;
  read: boolean;
}

export interface PortfolioProject {
  id: string;
  professionalId: string;
  title: string;
  category: string;
  description: string;
  images: string[];
  beforeImages?: string[];
  afterImages?: string[];
  tags: string[];
  completedAt?: number;
}

export interface WorkingSchedule {
  id: string;
  professionalId: string;
  dayOfWeek: number; // 0-6
  startMinute: number; // 0-1440
  endMinute: number;
  isDayOff: boolean;
}

export interface Appointment {
  id: string;
  orderId: string;
  professionalId: string;
  start: number;
  end: number;
  status: "scheduled" | "completed" | "cancelled" | "no_show";
}

class UstaTopDB extends Dexie {
  professionals!: Table<Professional, string>;
  categories!: Table<Category, string>;
  services!: Table<Service, string>;
  requests!: Table<ServiceRequest, string>;
  quotations!: Table<Quotation, string>;
  orders!: Table<Order, string>;
  reviews!: Table<Review, string>;
  messages!: Table<Message, string>;
  portfolio!: Table<PortfolioProject, string>;
  schedules!: Table<WorkingSchedule, string>;
  appointments!: Table<Appointment, string>;

  constructor() {
    super("ustaTopDB");
    this.version(1).stores({
      professionals: "id, name, categoryId, regions, status, rating",
      categories: "id, slug, order",
      services: "id, professionalId, categoryId",
      requests: "id, customerId, categoryId, status, createdAt",
      quotations: "id, requestId, professionalId, status",
      orders: "id, requestId, professionalId, customerId, status",
      reviews: "id, orderId, professionalId, rating",
      messages: "id, conversationId, senderId, createdAt",
      portfolio: "id, professionalId, category",
      schedules: "id, professionalId, dayOfWeek",
      appointments: "id, orderId, professionalId, start, end, status",
    });
  }
}

export const db = new UstaTopDB();
