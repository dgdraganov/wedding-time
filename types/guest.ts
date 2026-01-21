import { Database } from './database'

export type Guest = Database['public']['Tables']['guests']['Row']
export type GuestInsert = Database['public']['Tables']['guests']['Insert']
export type GuestUpdate = Database['public']['Tables']['guests']['Update']

export type AdditionalGuest = Database['public']['Tables']['additional_guests']['Row']
export type AdditionalGuestInsert = Database['public']['Tables']['additional_guests']['Insert']

export type RSVPStatus = 'pending' | 'confirmed' | 'declined'

export interface RSVPFormData {
  rsvp_status: RSVPStatus
  dietary_restrictions?: string
  phone_number?: string
  additional_guests: {
    first_name: string
    last_name: string
    dietary_restrictions?: string
  }[]
}

export interface GuestWithAdditional extends Guest {
  additional_guests: AdditionalGuest[]
}
