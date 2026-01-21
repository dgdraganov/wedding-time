# Wedding Website

A beautiful, full-featured wedding website built with Next.js, Supabase, and Resend.

## Features

- 💌 **Unique RSVP Links**: Each guest receives a personalized invitation email with a unique link
- ✅ **RSVP Management**: Guests can confirm attendance, add plus-ones, and specify dietary restrictions
- 📧 **Email System**: Automated invitation and confirmation emails using Resend
- 📊 **Admin Dashboard**: Manage guest list, send invitations, view RSVPs
- 📸 **Photo Gallery**: Coming soon - upload and share wedding photos
- 📱 **Mobile Responsive**: Works perfectly on all devices

## Tech Stack

- **Framework**: Next.js 16 with TypeScript
- **Database**: Supabase (PostgreSQL)
- **Email**: Resend with React Email templates
- **Styling**: Tailwind CSS v3
- **Authentication**: Supabase Auth (for admin)

## Quick Start

The development server is already running at [http://localhost:3000](http://localhost:3000)

## Setup Instructions

### ✅ Already Completed

1. ✅ Dependencies installed
2. ✅ Supabase configured (you set this up)
3. ✅ Resend configured (you set this up)
4. ✅ Environment variables set

### Next Steps

#### 1. Customize Your Wedding Details

Update these files with your information:

**[app/page.tsx](app/page.tsx)** - Replace placeholders:
- `[Your Names]` with your actual names
- `[Your Wedding Date]` with the date
- `[Your Wedding Time]` with the time
- `[Your Venue Name]` with venue name
- `[Venue Address]` with the address
- `[your-email@example.com]` with your email

**[emails/invitation.tsx](emails/invitation.tsx)** - Update:
- Wedding date, time, and venue details
- Your names at the bottom

**[app/layout.tsx](app/layout.tsx)** - Update:
- Page title with your names

#### 2. Update Email Sender Address

**Important**: Once you verify your domain with Resend, update the `from` address in:

- [app/api/send-invitation/route.ts](app/api/send-invitation/route.ts:45)
- [app/api/rsvp/route.ts](app/api/rsvp/route.ts:60)

Change from `onboarding@resend.dev` to `noreply@yourdomain.com`

## How to Use

### Admin Dashboard

Visit [http://localhost:3000/admin](http://localhost:3000/admin)

1. **Add Guests**: Click "+ Add Guest" and enter guest details
2. **Send Invitations**: Click "Send Invitation" for each guest
   - Generates unique RSVP token
   - Sends personalized email with RSVP link
3. **Monitor RSVPs**: View statistics and guest responses

### Guest RSVP Flow

1. Guest receives invitation email
2. Clicks unique RSVP link
3. Fills out form:
   - Confirm/decline attendance
   - Add additional guests
   - Specify dietary restrictions
   - Update phone number
4. Receives confirmation email

### Testing the RSVP Flow

1. Add yourself as a guest in admin dashboard
2. Click "Send Invitation"
3. Check your email for the invitation
4. Click the RSVP link to test the form
5. Submit and verify confirmation email

## Project Structure

```
wedding-time/
├── app/
│   ├── admin/page.tsx          # Admin dashboard
│   ├── rsvp/page.tsx           # Guest RSVP form
│   ├── gallery/page.tsx        # Photo gallery
│   ├── api/
│   │   ├── guests/             # Guest management APIs
│   │   ├── rsvp/               # RSVP submission
│   │   └── send-invitation/    # Email sending
│   └── page.tsx                # Home page
├── lib/
│   ├── supabase/               # Database clients
│   └── utils/                  # Helper functions
├── types/                      # TypeScript definitions
├── emails/                     # Email templates
└── supabase-schema.sql         # Database schema
```

## Database

Your Supabase database includes:

- **guests**: Main guest list with RSVP status
- **additional_guests**: Plus-ones added by guests
- **photos**: For future gallery feature

All tables have Row Level Security (RLS) enabled for data protection.

## Deployment to Vercel

When ready to deploy:

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `NEXT_PUBLIC_APP_URL` (your production URL)
5. Deploy!

## Cost Breakdown

- **Vercel**: Free
- **Supabase**: Free tier (500MB DB, 1GB storage, 2GB bandwidth)
- **Resend**: Free tier (100 emails/day, 3,000/month)
- **Custom Domain** (optional): ~$12/year

Total monthly cost: **$0** (free tiers are generous!)

## Support

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [Resend Docs](https://resend.com/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
