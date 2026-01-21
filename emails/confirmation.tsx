import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'

interface ConfirmationEmailProps {
  guestName: string
  rsvpStatus: 'confirmed' | 'declined'
  additionalGuestsCount?: number
}

export default function ConfirmationEmail({
  guestName,
  rsvpStatus,
  additionalGuestsCount = 0,
}: ConfirmationEmailProps) {
  const isConfirmed = rsvpStatus === 'confirmed'

  return (
    <Html>
      <Head />
      <Preview>
        {isConfirmed
          ? 'Thank you for your RSVP!'
          : 'We received your RSVP'}
      </Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>
            {isConfirmed ? '✓ RSVP Confirmed!' : 'RSVP Received'}
          </Heading>

          <Text style={text}>Dear {guestName},</Text>

          {isConfirmed ? (
            <>
              <Text style={text}>
                Thank you for confirming your attendance! We're thrilled that
                you'll be joining us on our special day.
                {additionalGuestsCount > 0 &&
                  ` We've also received your RSVP for ${additionalGuestsCount} additional ${
                    additionalGuestsCount === 1 ? 'guest' : 'guests'
                  }.`}
              </Text>

              <Section style={infoBox}>
                <Text style={infoText}>
                  <strong>What's Next?</strong>
                </Text>
                <Text style={infoText}>
                  • We'll send you more details closer to the date
                  <br />
                  • Check our wedding website for updates and photos
                  <br />
                  • Feel free to upload your photos to our gallery
                </Text>
              </Section>

              <Text style={text}>
                If you need to make any changes to your RSVP or have any
                questions, please don't hesitate to reach out to us directly.
              </Text>
            </>
          ) : (
            <>
              <Text style={text}>
                Thank you for letting us know. We're sorry you won't be able to
                join us, but we understand and appreciate you taking the time to
                respond.
              </Text>

              <Text style={text}>
                We'll miss celebrating with you, but we hope to see you soon!
              </Text>
            </>
          )}

          <Text style={footerText}>
            {isConfirmed ? "Can't wait to celebrate with you!" : 'With love,'}
            <br />
            <br />
            [Your Names]
          </Text>
        </Container>
      </Body>
    </Html>
  )
}

const main = {
  backgroundColor: '#f6f9fc',
  fontFamily:
    '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
}

const container = {
  backgroundColor: '#ffffff',
  margin: '0 auto',
  padding: '20px 0 48px',
  marginBottom: '64px',
  maxWidth: '600px',
}

const h1 = {
  color: '#333',
  fontSize: '32px',
  fontWeight: 'bold',
  margin: '40px 0',
  padding: '0',
  textAlign: 'center' as const,
}

const text = {
  color: '#333',
  fontSize: '16px',
  lineHeight: '26px',
  margin: '16px 32px',
}

const infoBox = {
  backgroundColor: '#f0fdf4',
  borderRadius: '8px',
  border: '1px solid #86efac',
  margin: '24px 32px',
  padding: '24px',
}

const infoText = {
  color: '#333',
  fontSize: '14px',
  lineHeight: '22px',
  margin: '8px 0',
}

const footerText = {
  color: '#666',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '32px 32px',
  textAlign: 'center' as const,
}
