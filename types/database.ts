export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      guests: {
        Row: {
          id: string
          email: string
          first_name: string
          last_name: string
          invitation_token: string | null
          invitation_sent_at: string | null
          rsvp_status: 'pending' | 'confirmed' | 'declined' | null
          rsvp_submitted_at: string | null
          dietary_restrictions: string | null
          phone_number: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          first_name: string
          last_name: string
          invitation_token?: string | null
          invitation_sent_at?: string | null
          rsvp_status?: 'pending' | 'confirmed' | 'declined' | null
          rsvp_submitted_at?: string | null
          dietary_restrictions?: string | null
          phone_number?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          first_name?: string
          last_name?: string
          invitation_token?: string | null
          invitation_sent_at?: string | null
          rsvp_status?: 'pending' | 'confirmed' | 'declined' | null
          rsvp_submitted_at?: string | null
          dietary_restrictions?: string | null
          phone_number?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      additional_guests: {
        Row: {
          id: string
          primary_guest_id: string
          first_name: string
          last_name: string
          dietary_restrictions: string | null
          created_at: string
        }
        Insert: {
          id?: string
          primary_guest_id: string
          first_name: string
          last_name: string
          dietary_restrictions?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          primary_guest_id?: string
          first_name?: string
          last_name?: string
          dietary_restrictions?: string | null
          created_at?: string
        }
      }
      photos: {
        Row: {
          id: string
          file_name: string
          file_path: string
          uploaded_by_guest_id: string | null
          uploaded_by_admin: boolean
          caption: string | null
          created_at: string
          is_visible: boolean
        }
        Insert: {
          id?: string
          file_name: string
          file_path: string
          uploaded_by_guest_id?: string | null
          uploaded_by_admin?: boolean
          caption?: string | null
          created_at?: string
          is_visible?: boolean
        }
        Update: {
          id?: string
          file_name?: string
          file_path?: string
          uploaded_by_guest_id?: string | null
          uploaded_by_admin?: boolean
          caption?: string | null
          created_at?: string
          is_visible?: boolean
        }
      }
    }
  }
}
