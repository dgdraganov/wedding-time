import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components'

interface InvitationEmailProps {
  guestName: string
  rsvpLink: string
}

export default function InvitationEmail({
  guestName,
  rsvpLink,
}: InvitationEmailProps) {
  return (
    <Html>
      <Head />
      <Preview>You're invited to our wedding!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>You're Invited!</Heading>

          <Text style={text}>Dear {guestName},</Text>

          <Text style={text}>
            We are delighted to invite you to celebrate our wedding with us.
            Your presence would mean the world to us as we begin this new
            chapter of our lives together.
          </Text>

          <Section style={dateSection}>
            <Text style={dateText}>
              <strong>Date:</strong> [Your Wedding Date]
            </Text>
            <Text style={dateText}>
              <strong>Time:</strong> [Your Wedding Time]
            </Text>
            <Text style={dateText}>
              <strong>Venue:</strong> [Your Venue Name & Address]
            </Text>
          </Section>

          <Text style={text}>
            Please let us know if you can join us by clicking the button below
            to RSVP. You can also add any additional guests and let us know
            about dietary restrictions.
          </Text>

          <Section style={buttonContainer}>
            <Button style={button} href={rsvpLink}>
              RSVP Now
            </Button>
          </Section>

          <Text style={footerText}>
            We can't wait to celebrate with you!
            <br />
            <br />
            With love,
            <br />
            [Your Names]
          </Text>

          <Text style={smallText}>
            If the button doesn't work, copy and paste this link into your browser:
            <br />
            {rsvpLink}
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

const dateSection = {
  backgroundColor: '#f9fafb',
  borderRadius: '8px',
  margin: '24px 32px',
  padding: '24px',
}

const dateText = {
  color: '#333',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '8px 0',
}

const buttonContainer = {
  textAlign: 'center' as const,
  margin: '32px 0',
}

const button = {
  backgroundColor: '#5469d4',
  borderRadius: '8px',
  color: '#fff',
  fontSize: '16px',
  fontWeight: 'bold',
  textDecoration: 'none',
  textAlign: 'center' as const,
  display: 'inline-block',
  padding: '14px 40px',
}

const footerText = {
  color: '#666',
  fontSize: '16px',
  lineHeight: '24px',
  margin: '32px 32px',
  textAlign: 'center' as const,
}

const smallText = {
  color: '#8898aa',
  fontSize: '12px',
  lineHeight: '18px',
  margin: '16px 32px',
  textAlign: 'center' as const,
}
