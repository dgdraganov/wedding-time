import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { generateInvitationToken } from '@/lib/utils/token'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { guestId } = body

    if (!guestId) {
      return NextResponse.json(
        { error: 'Guest ID is required' },
        { status: 400 }
      )
    }

    // Check if API key is configured
    if (!process.env.RESEND_API_KEY) {
      return NextResponse.json(
        { error: 'Resend API key is not configured' },
        { status: 500 }
      )
    }

    const supabase = createAdminClient()

    // Get guest details
    const { data: guest, error: guestError } = await supabase
      .from('guests')
      .select('*')
      .eq('id', guestId)
      .single()

    if (guestError || !guest) {
      return NextResponse.json(
        { error: 'Guest not found' },
        { status: 404 }
      )
    }

    // Generate token if doesn't exist
    let token = guest.invitation_token
    if (!token) {
      token = generateInvitationToken()

      const { error: updateError } = await supabase
        .from('guests')
        .update({ invitation_token: token })
        .eq('id', guestId)

      if (updateError) {
        throw updateError
      }
    }

    // Create RSVP link
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const rsvpLink = `${appUrl}/rsvp?token=${token}`
    const guestName = `${guest.first_name} ${guest.last_name}`

    // Create simple HTML email
    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { text-align: center; margin-bottom: 30px; }
            .button { display: inline-block; padding: 14px 40px; background-color: #5469d4; color: white; text-decoration: none; border-radius: 8px; font-weight: bold; }
            .date-section { background-color: #f9fafb; border-radius: 8px; padding: 24px; margin: 24px 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>You're Invited!</h1>
            </div>
            <p>Dear ${guestName},</p>
            <p>We are delighted to invite you to celebrate our wedding with us. Your presence would mean the world to us as we begin this new chapter of our lives together.</p>
            <div class="date-section">
              <p><strong>Date:</strong> [Your Wedding Date]</p>
              <p><strong>Time:</strong> [Your Wedding Time]</p>
              <p><strong>Venue:</strong> [Your Venue Name & Address]</p>
            </div>
            <p>Please let us know if you can join us by clicking the button below to RSVP.</p>
            <div style="text-align: center; margin: 32px 0;">
              <a href="${rsvpLink}" class="button">RSVP Now</a>
            </div>
            <p style="text-align: center; color: #666;">
              We can't wait to celebrate with you!<br><br>
              With love,<br>
              [Your Names]
            </p>
            <p style="text-align: center; color: #8898aa; font-size: 12px;">
              If the button doesn't work, copy and paste this link:<br>
              ${rsvpLink}
            </p>
          </div>
        </body>
      </html>
    `

    // Send email using Resend REST API directly
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Wedding Invitation <onboarding@resend.dev>',
        to: [guest.email],
        subject: "You're Invited to Our Wedding!",
        html: emailHtml,
      }),
    })

    if (!emailResponse.ok) {
      const errorData = await emailResponse.json()
      console.error('Resend API error:', errorData)

      // Check for domain verification error
      if (errorData.message && errorData.message.includes('verify a domain')) {
        return NextResponse.json(
          {
            error: 'Domain not verified. In test mode, you can only send emails to mazalov92@gmail.com. To send to other addresses, verify a domain at resend.com/domains.',
            isVerificationError: true
          },
          { status: 403 }
        )
      }

      return NextResponse.json(
        { error: `Resend API error: ${errorData.message || JSON.stringify(errorData)}` },
        { status: 500 }
      )
    }

    const emailData = await emailResponse.json()

    // Update invitation sent timestamp
    await supabase
      .from('guests')
      .update({ invitation_sent_at: new Date().toISOString() })
      .eq('id', guestId)

    return NextResponse.json({
      success: true,
      message: 'Invitation sent successfully',
      emailId: emailData?.id,
    })
  } catch (error) {
    console.error('Error sending invitation:', error)
    return NextResponse.json(
      { error: 'Failed to send invitation' },
      { status: 500 }
    )
  }
}
