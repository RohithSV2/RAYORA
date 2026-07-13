import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type Product = {
  id: string;
  name: string;
  category: string;
  weight: number;
  price: number;
  stock: number;
  status: string;
  image_url: string | null;
  description: string | null;
  created_at: string;
};

export type Order = {
  id: string;
  order_id: string;
  customer_name: string;
  product_name: string;
  amount: number;
  status: string;
  created_at: string;
};

export type Inquiry = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  type: string | null;
  message: string | null;
  status: string;
  created_at: string;
};

export type Application = {
  id: string;
  first_name: string;
  last_name: string | null;
  email: string;
  phone: string | null;
  role: string | null;
  experience: string | null;
  portfolio: string | null;
  cover_letter: string | null;
  status: string;
  created_at: string;
};

export type CustomRequest = {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  jewellery_type: string | null;
  description: string | null;
  budget: string | null;
  status: string;
  created_at: string;
};

export const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
