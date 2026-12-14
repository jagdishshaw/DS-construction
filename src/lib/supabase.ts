import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let client: SupabaseClient | null = null;

export function getSupabaseClient(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!client) {
    client = createClient(supabaseUrl, supabaseAnonKey);
  }
  return client;
}

export type UserRole = "admin" | "project_manager" | "client";

export type ProjectStage =
  | "Initial Discussion"
  | "Planning"
  | "Material Procurement"
  | "Work in Progress"
  | "Quality Inspection"
  | "Completed";

export const PROJECT_STAGES: ProjectStage[] = [
  "Initial Discussion",
  "Planning",
  "Material Procurement",
  "Work in Progress",
  "Quality Inspection",
  "Completed",
];

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Quotation Sent"
  | "In Discussion"
  | "Converted"
  | "Closed";

export const LEAD_STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Quotation Sent",
  "In Discussion",
  "Converted",
  "Closed",
];
