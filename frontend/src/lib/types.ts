export interface SiteSettings {
  org_name: string;
  org_name_hi?: string;
  tagline: string;
  address: string;
  address_verified: boolean;
  suburb: string;
  phone: string;
  whatsapp: string;
  email: string;
  google_maps_embed_url: string;
  youtube_live_url: string;
  social_facebook: string;
  social_instagram: string;
  social_youtube: string;
  social_whatsapp: string;
  abn_placeholder: string;
  tax_deductible_status: boolean;
  donation_notice: string;
  seo_title: string;
  seo_description: string;
  ga_measurement_id: string;
  gsc_verification: string;
  timezone: string;
  currency: string;
}

export interface AnnouncementItem {
  id: number;
  title_en: string;
  title_hi?: string | null;
  message_en: string;
  message_hi?: string | null;
  link_url?: string | null;
  link_label?: string | null;
  priority: "info" | "important" | "urgent";
  is_active: boolean;
  starts_at?: string | null;
  ends_at?: string | null;
}

export interface TempleTimingItem {
  id: number;
  category: "opening_hours" | "aarti" | "darshan" | "bhajan" | "visitor_info";
  title_en: string;
  title_hi?: string | null;
  day_label: string;
  time_label: string;
  notes?: string | null;
  is_placeholder: boolean;
  sort_order: number;
  is_active: boolean;
}

export interface EventItem {
  id: number;
  title_en: string;
  title_hi?: string | null;
  slug: string;
  category: string;
  event_date: string;
  start_time: string;
  end_time?: string | null;
  timezone: string;
  location: string;
  is_location_tbc: boolean;
  short_description_en: string;
  short_description_hi?: string | null;
  description_en: string;
  description_hi?: string | null;
  image_url: string;
  poster_url?: string | null;
  registration_open: boolean;
  max_capacity?: number | null;
  registrations_count?: number;
  is_featured: boolean;
  is_published: boolean;
}

export interface ProgramItem {
  id: number;
  title_en: string;
  title_hi?: string | null;
  slug: string;
  category: string;
  schedule_label: string;
  audience: string;
  summary_en: string;
  summary_hi?: string | null;
  description_en: string;
  image_url?: string | null;
  status: "proposed" | "enrolling" | "active";
  sort_order: number;
  is_active: boolean;
}

export interface GalleryItem {
  id: number;
  title_en: string;
  title_hi?: string | null;
  category:
    | "temple"
    | "deity"
    | "celebrations"
    | "bhajan"
    | "community"
    | "cultural"
    | "videos";
  media_type: "image" | "youtube";
  media_url: string;
  thumbnail_url?: string | null;
  caption?: string | null;
  sort_order: number;
  is_featured: boolean;
}

export interface PageBlock {
  id: number;
  page_slug: string;
  section_key: string;
  title_en: string;
  title_hi?: string | null;
  body_en: string;
  body_hi?: string | null;
  image_url?: string | null;
  cta_label?: string | null;
  cta_url?: string | null;
}

export interface HomeBanner {
  id: number;
  eyebrow_en: string;
  eyebrow_hi?: string | null;
  heading_en: string;
  heading_hi?: string | null;
  subheading_en: string;
  subheading_hi?: string | null;
  hindi_verse: string;
  image_url: string;
  is_active: boolean;
  sort_order: number;
}

export interface DonationRecord {
  id: number;
  receipt_number: string;
  donor_name: string;
  donor_email: string;
  donor_phone?: string | null;
  amount_aud: number;
  frequency: "one_time" | "monthly";
  purpose: string;
  payment_provider: string;
  payment_status: "pending" | "paid" | "failed" | "refunded" | "pledged";
  transaction_ref?: string | null;
  message?: string | null;
  is_anonymous: boolean;
  created_at: string;
}

export interface DashboardStats {
  total_donations_aud: number;
  paid_donations_count: number;
  pending_donations_count: number;
  upcoming_events_count: number;
  event_registrations_count: number;
  members_count: number;
  volunteers_count: number;
  enquiries_count: number;
  unread_enquiries_count: number;
  subscribers_count: number;
  gallery_count: number;
  programs_count: number;
}
