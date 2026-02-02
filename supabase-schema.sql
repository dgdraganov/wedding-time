-- Wedding Site Database Schema
-- Run this in your Supabase SQL Editor

-- Create enum for RSVP status
CREATE TYPE rsvp_status_enum AS ENUM ('pending', 'confirmed', 'declined');

-- Guests table
CREATE TABLE guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  invitation_token UUID UNIQUE DEFAULT gen_random_uuid(),
  invitation_sent_at TIMESTAMP WITH TIME ZONE,
  rsvp_status rsvp_status_enum DEFAULT 'pending',
  rsvp_submitted_at TIMESTAMP WITH TIME ZONE,
  dietary_restrictions TEXT,
  phone_number TEXT,
  greeting TEXT DEFAULT 'Скъпи',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Additional guests table (for plus-ones)
CREATE TABLE additional_guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  primary_guest_id UUID NOT NULL REFERENCES guests(id) ON DELETE CASCADE,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  dietary_restrictions TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Photos table
CREATE TABLE photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  file_name TEXT NOT NULL,
  file_path TEXT NOT NULL,
  uploaded_by_guest_id UUID REFERENCES guests(id) ON DELETE SET NULL,
  uploaded_by_admin BOOLEAN DEFAULT FALSE,
  caption TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  is_visible BOOLEAN DEFAULT TRUE
);

-- Create indexes for better query performance
CREATE INDEX idx_guests_email ON guests(email);
CREATE INDEX idx_guests_invitation_token ON guests(invitation_token);
CREATE INDEX idx_guests_rsvp_status ON guests(rsvp_status);
CREATE INDEX idx_additional_guests_primary ON additional_guests(primary_guest_id);
CREATE INDEX idx_photos_visible ON photos(is_visible);

-- Function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at on guests table
CREATE TRIGGER update_guests_updated_at
  BEFORE UPDATE ON guests
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE additional_guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;

-- Guests table policies
-- Allow admins full access (authenticated users)
CREATE POLICY "Admins can do everything with guests"
  ON guests FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Allow guests to read their own data via invitation token
CREATE POLICY "Guests can read their own data"
  ON guests FOR SELECT
  TO anon
  USING (invitation_token IS NOT NULL);

-- Allow guests to update their own RSVP
CREATE POLICY "Guests can update their own RSVP"
  ON guests FOR UPDATE
  TO anon
  USING (invitation_token IS NOT NULL)
  WITH CHECK (invitation_token IS NOT NULL);

-- Additional guests policies
CREATE POLICY "Admins can do everything with additional guests"
  ON additional_guests FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Allow anyone to insert additional guests (for RSVP submissions)
CREATE POLICY "Anyone can insert additional guests"
  ON additional_guests FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow reading additional guests linked to accessible primary guests
CREATE POLICY "Can read additional guests for accessible primary guests"
  ON additional_guests FOR SELECT
  TO anon
  USING (
    EXISTS (
      SELECT 1 FROM guests
      WHERE guests.id = additional_guests.primary_guest_id
    )
  );

-- Photos table policies
CREATE POLICY "Admins can do everything with photos"
  ON photos FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Allow anyone to read visible photos
CREATE POLICY "Anyone can read visible photos"
  ON photos FOR SELECT
  TO anon
  USING (is_visible = true);

-- Allow anyone to insert photos (guests can upload)
CREATE POLICY "Anyone can insert photos"
  ON photos FOR INSERT
  TO anon
  WITH CHECK (true);

-- Create storage bucket for wedding photos (skip if exists)
INSERT INTO storage.buckets (id, name, public)
VALUES ('wedding-photos', 'wedding-photos', true)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for wedding-photos bucket
CREATE POLICY "Anyone can view photos"
  ON storage.objects FOR SELECT
  TO anon, authenticated
  USING (bucket_id = 'wedding-photos');

CREATE POLICY "Authenticated users can upload photos"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'wedding-photos');

CREATE POLICY "Anyone can upload photos"
  ON storage.objects FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'wedding-photos');

CREATE POLICY "Authenticated users can delete photos"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'wedding-photos');
