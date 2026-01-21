import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { Resend } from 'resend'
import ConfirmationEmail from '@/emails/confirmation'
import { RSVPFormData } from '@/types/guest'
import { isValidTokenFormat } from '@/lib/utils/token'

const resend = new Resend(process.env.RESEND_API_KEY!)

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { token, rsvpData } = body as {
      token: string
      rsvpData: RSVPFormData
    }

    if (!token || !isValidTokenFormat(token)) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // Verify token and get guest
    const { data: guest, error: guestError } = await supabase
      .from('guests')
      .select('*')
      .eq('invitation_token', token)
      .single()

    if (guestError || !guest) {
      return NextResponse.json(
        { error: 'Invalid invitation token' },
        { status: 404 }
      )
    }

    // Update guest RSVP
    const { error: updateError } = await supabase
      .from('guests')
      .update({
        rsvp_status: rsvpData.rsvp_status,
        rsvp_submitted_at: new Date().toISOString(),
        dietary_restrictions: rsvpData.dietary_restrictions || null,
        phone_number: rsvpData.phone_number || null,
      })
      .eq('id', guest.id)

    if (updateError) {
      throw updateError
    }

    // Add additional guests if any
    if (rsvpData.additional_guests && rsvpData.additional_guests.length > 0) {
      const additionalGuestsToInsert = rsvpData.additional_guests.map((ag) => ({
        primary_guest_id: guest.id,
        first_name: ag.first_name,
        last_name: ag.last_name,
        dietary_restrictions: ag.dietary_restrictions || null,
      }))

      const { error: additionalError } = await supabase
        .from('additional_guests')
        .insert(additionalGuestsToInsert)

      if (additionalError) {
        throw additionalError
      }
    }

    // Send confirmation email
    try {
      await resend.emails.send({
        from: 'Wedding RSVP <onboarding@resend.dev>', // Update with your verified domain
        to: guest.email,
        subject: rsvpData.rsvp_status === 'confirmed'
          ? 'Thank you for your RSVP!'
          : 'We received your RSVP',
        react: ConfirmationEmail({
          guestName: `${guest.first_name} ${guest.last_name}`,
          rsvpStatus: rsvpData.rsvp_status,
          additionalGuestsCount: rsvpData.additional_guests?.length || 0,
        }),
      })
    } catch (emailError) {
      console.error('Error sending confirmation email:', emailError)
      // Don't fail the request if email fails
    }

    return NextResponse.json({
      success: true,
      message: 'RSVP submitted successfully',
    })
  } catch (error) {
    console.error('Error submitting RSVP:', error)
    return NextResponse.json(
      { error: 'Failed to submit RSVP' },
      { status: 500 }
    )
  }
}
