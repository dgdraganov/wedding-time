'use client'

import { Suspense, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Great_Vibes } from 'next/font/google'

const greatVibes = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
})

// Guest info type from Supabase
interface GuestInfo {
  names: string[]
  greeting: string
}

// Fetch guest data from Supabase via API
async function fetchGuestByToken(token: string): Promise<GuestInfo | null> {
  try {
    const response = await fetch(`/api/guests/verify-token?token=${encodeURIComponent(token)}`)
    if (!response.ok) {
      return null
    }
    const data = await response.json()
    if (data.guest) {
      // Combine first_name and last_name into names array
      const names = [`${data.guest.first_name} ${data.guest.last_name}`]
      return {
        names,
        greeting: data.guest.greeting || 'Скъпи'
      }
    }
    return null
  } catch (error) {
    console.error('Error fetching guest:', error)
    return null
  }
}

function GuestsPageContent() {
  const searchParams = useSearchParams()
  const [daysToGo, setDaysToGo] = useState(0)
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [guestInfo, setGuestInfo] = useState<GuestInfo | null>(null)
  const [isLoadingGuest, setIsLoadingGuest] = useState(true)

  useEffect(() => {
    const weddingDate = new Date('2026-06-26T16:00:00')

    const updateCountdown = () => {
      const now = new Date()
      const diffTime = weddingDate.getTime() - now.getTime()

      if (diffTime > 0) {
        const days = Math.floor(diffTime / (1000 * 60 * 60 * 24))
        const hours = Math.floor((diffTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
        const minutes = Math.floor((diffTime % (1000 * 60 * 60)) / (1000 * 60))
        const seconds = Math.floor((diffTime % (1000 * 60)) / 1000)

        setDaysToGo(days)
        setCountdown({ days, hours, minutes, seconds })
      }
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)

    // Fetch guest info from Supabase
    const token = searchParams.get('token')
    if (token) {
      fetchGuestByToken(token).then((info) => {
        setGuestInfo(info)
        setIsLoadingGuest(false)
      })
    } else {
      setIsLoadingGuest(false)
    }

    // Trigger animations after mount
    setTimeout(() => setIsLoaded(true), 100)

    return () => clearInterval(interval)
  }, [searchParams])

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5efe6', fontFamily: 'Georgia, serif' }}>
      {/* Hero Section */}
      <section className="relative min-h-screen">
        {/* Background image with blur */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("/dasij34343kaosdj1pojr3e.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'top',
            backgroundRepeat: 'no-repeat',
            filter: 'blur(3px)',
          }}
        />
        {/* Overlay to darken slightly */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: 'rgba(212, 200, 184, 0.3)' }}
        />
        {/* Top decorative border */}
        <div
          className="absolute top-0 left-0 right-0 h-16"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 20\'%3E%3Cpath d=\'M0,10 Q25,0 50,10 T100,10 L100,0 L0,0 Z\' fill=\'%238B4513\' opacity=\'0.3\'/%3E%3C/svg%3E")',
            backgroundRepeat: 'repeat-x',
          }}
        />

        <div className="container mx-auto px-4 pt-20 pb-12 text-center relative z-10">
          {/* Days Counter */}
          <div
            className="mb-4 transition-all duration-700 ease-out"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(-20px)',
            }}
          >
            <span
              className="inline-block px-6 py-2 text-sm tracking-widest"
              style={{ backgroundColor: '#e8e0d4', color: '#4a4a4a', border: '1px solid #c9b99a' }}
            >
              {daysToGo} DAYS TO GO!
            </span>
          </div>

          {/* Date and Venue */}
          <div
            className="mb-8 transition-all duration-700 ease-out"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(-20px)',
              transitionDelay: '150ms',
            }}
          >
            <span
              className="inline-block px-6 py-2 text-sm tracking-widest"
              style={{ backgroundColor: '#e8e0d4', color: '#4a4a4a', border: '1px solid #c9b99a' }}
            >
              26 ЮНИ 2026 | Вила Юстина
            </span>
          </div>

          {/* Names */}
          <h1
            className={`text-6xl md:text-8xl lg:text-8xl mb-12 transition-all duration-1000 ease-out ${greatVibes.className}`}
            style={{
              color: '#b22222',
              textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
              transitionDelay: '300ms',
            }}
          >
            Христа & Димитър
          </h1>

          {/* Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-all duration-700 ease-out"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: '500ms',
            }}
          >
            <a
              href="/rsvp"
              className="px-12 py-4 text-sm font-semibold tracking-widest transition-all hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: '#8b7355', color: '#fff' }}
            >
              RSVP
            </a>
            <a
              href="#registry"
              className="px-12 py-4 text-sm font-semibold tracking-widest transition-all hover:opacity-90 hover:scale-105"
              style={{ backgroundColor: '#cd5c5c', color: '#fff' }}
            >
              REGISTRY
            </a>
          </div>

          {/* Hero Image */}
          <div
            className="max-w-4xl mx-auto h-80 md:h-96 transition-all duration-1000 ease-out overflow-hidden"
            style={{
              opacity: isLoaded ? 1 : 0,
              transform: isLoaded ? 'translateY(0)' : 'translateY(40px)',
              transitionDelay: '700ms',
              borderRadius: '50px',
            }}
          >
            <img
              src="/pic3.webp"
              alt="Wedding hero"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Personalized Guest Welcome Section */}
      {!isLoadingGuest && guestInfo && (
        <section className="py-16 px-4" style={{ backgroundColor: '#f5efe6' }}>
          <div className="container mx-auto max-w-4xl text-center">
            <p
              className="text-2xl mb-4"
              style={{ fontFamily: 'cursive', color: '#8b4513' }}
            >
              {guestInfo.greeting}
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ color: '#b22222', fontFamily: 'Georgia, serif' }}
            >
              {guestInfo.names.join(' & ')}
            </h2>
            <div
              className="w-24 h-1 mx-auto mb-6"
              style={{ backgroundColor: '#b8860b' }}
            />
            <p className="text-lg leading-relaxed" style={{ color: '#5a5a5a' }}>
              С голяма радост Ви каним да споделите с нас най-щастливия ден от живота ни!
            </p>
          </div>
        </section>
      )}

      {/* Countdown Section */}
      <section className="py-16 px-4" style={{ backgroundColor: '#e8e0d4' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <p
            className="text-xl mb-8 tracking-widest"
            style={{ color: '#8b4513', fontFamily: 'Georgia, serif' }}
          >
            COUNTING DOWN TO OUR SPECIAL DAY
          </p>

          <div className="flex justify-center gap-4 md:gap-8">
            {/* Days */}
            <div className="flex flex-col items-center">
              <div
                className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center rounded-lg shadow-lg mb-3"
                style={{
                  backgroundColor: '#fff',
                  border: '2px solid #b8860b',
                }}
              >
                <span
                  className="text-3xl md:text-5xl font-bold"
                  style={{ color: '#b22222', fontFamily: 'Georgia, serif' }}
                >
                  {countdown.days}
                </span>
              </div>
              <span
                className="text-xs md:text-sm tracking-widest uppercase"
                style={{ color: '#8b7355' }}
              >
                Days
              </span>
            </div>

            {/* Separator */}
            <div className="flex items-center pb-8">
              <span className="text-2xl md:text-4xl" style={{ color: '#b8860b' }}>:</span>
            </div>

            {/* Hours */}
            <div className="flex flex-col items-center">
              <div
                className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center rounded-lg shadow-lg mb-3"
                style={{
                  backgroundColor: '#fff',
                  border: '2px solid #b8860b',
                }}
              >
                <span
                  className="text-3xl md:text-5xl font-bold"
                  style={{ color: '#b22222', fontFamily: 'Georgia, serif' }}
                >
                  {countdown.hours.toString().padStart(2, '0')}
                </span>
              </div>
              <span
                className="text-xs md:text-sm tracking-widest uppercase"
                style={{ color: '#8b7355' }}
              >
                Hours
              </span>
            </div>

            {/* Separator */}
            <div className="flex items-center pb-8">
              <span className="text-2xl md:text-4xl" style={{ color: '#b8860b' }}>:</span>
            </div>

            {/* Minutes */}
            <div className="flex flex-col items-center">
              <div
                className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center rounded-lg shadow-lg mb-3"
                style={{
                  backgroundColor: '#fff',
                  border: '2px solid #b8860b',
                }}
              >
                <span
                  className="text-3xl md:text-5xl font-bold"
                  style={{ color: '#b22222', fontFamily: 'Georgia, serif' }}
                >
                  {countdown.minutes.toString().padStart(2, '0')}
                </span>
              </div>
              <span
                className="text-xs md:text-sm tracking-widest uppercase"
                style={{ color: '#8b7355' }}
              >
                Minutes
              </span>
            </div>

            {/* Separator */}
            <div className="flex items-center pb-8">
              <span className="text-2xl md:text-4xl" style={{ color: '#b8860b' }}>:</span>
            </div>

            {/* Seconds */}
            <div className="flex flex-col items-center">
              <div
                className="w-20 h-20 md:w-28 md:h-28 flex items-center justify-center rounded-lg shadow-lg mb-3"
                style={{
                  backgroundColor: '#fff',
                  border: '2px solid #b8860b',
                }}
              >
                <span
                  className="text-3xl md:text-5xl font-bold"
                  style={{ color: '#b22222', fontFamily: 'Georgia, serif' }}
                >
                  {countdown.seconds.toString().padStart(2, '0')}
                </span>
              </div>
              <span
                className="text-xs md:text-sm tracking-widest uppercase"
                style={{ color: '#8b7355' }}
              >
                Seconds
              </span>
            </div>
          </div>

          <p
            className="mt-8 text-lg"
            style={{ color: '#5a5a5a', fontFamily: 'cursive' }}
          >
            26 Юни 2026
          </p>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f5efe6' }}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-8"
                style={{ color: '#8b4513', fontFamily: 'Georgia, serif' }}
              >
                ABOUT US
              </h2>
              <p className="mb-6 leading-relaxed" style={{ color: '#5a5a5a' }}>
                We first met in college, lost touch after graduation, then bumped into each other
                again a couple of years later at a mutual friend&apos;s birthday party. We went on our
                first date a week later and we&apos;ve become inseparable ever since!
              </p>
              <p className="leading-relaxed" style={{ color: '#5a5a5a' }}>
                As we&apos;re taking the next step in our life together, we&apos;re so happy and excited to
                celebrate our wedding day with you!
              </p>
            </div>
            <div className="h-80 md:h-96 relative flex items-center justify-center">
              {/* Photo 1 - rotated left */}
              <div
                className="absolute w-36 sm:w-44 md:w-64 h-48 sm:h-56 md:h-80 shadow-xl border-4 border-white overflow-hidden"
                style={{
                  transform: 'rotate(-8deg)',
                  left: '5%',
                  zIndex: 1,
                }}
              >
                <img
                  src="/pic1.webp"
                  alt="Wedding photo 1"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Photo 2 - rotated right, overlapping */}
              <div
                className="absolute w-36 sm:w-44 md:w-64 h-48 sm:h-56 md:h-80 shadow-xl border-4 border-white overflow-hidden"
                style={{
                  transform: 'rotate(6deg)',
                  right: '5%',
                  zIndex: 2,
                }}
              >
                <img
                  src="/pic2.webp"
                  alt="Wedding photo 2"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About The Wedding Section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#e8e0d4' }}>
        <div className="container mx-auto max-w-6xl">
          <h2
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
            style={{ color: '#8b4513', fontFamily: 'Georgia, serif' }}
          >
            ABOUT THE WEDDING
          </h2>

          {/* Image Gallery */}
          <div className="grid grid-cols-3 gap-4 mb-16">
            <div
              className="aspect-square rounded-sm"
              style={{
                backgroundColor: '#c9a87c',
                backgroundImage: 'linear-gradient(45deg, #d4b896 0%, #a08060 100%)',
              }}
            />
            <div className="aspect-square rounded-sm overflow-hidden">
              <img
                src="/yustina.png"
                alt="Villa Yustina"
                className="w-full h-full object-contain"
                style={{ backgroundColor: '#e8e0d4' }}
              />
            </div>
            <div
              className="aspect-square rounded-sm"
              style={{
                backgroundColor: '#c9a87c',
                backgroundImage: 'linear-gradient(135deg, #d4b896 0%, #a08060 100%)',
              }}
            />
          </div>

          {/* Wedding Details */}
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: '#b8860b' }}>WEDDING VENUE</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#5a5a5a' }}>
                The ceremony and reception will be at Viewpoint Garden Hotel in Venston Bay.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: '#b8860b' }}>ACCOMMODATIONS</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#5a5a5a' }}>
                Get a 5% discount if you book at our wedding venue. There are also several hotel and bed and
                breakfast options in the area.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4" style={{ color: '#b8860b' }}>ACTIVITIES</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#5a5a5a' }}>
                Please join us for the rehearsal dinner on the day before the wedding and a post-wedding
                brunch the day after.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section with Google Maps */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f5efe6' }}>
        <div className="container mx-auto max-w-6xl">
          <h2
            className="text-4xl md:text-5xl font-bold mb-12 text-center"
            style={{ color: '#8b4513', fontFamily: 'Georgia, serif' }}
          >
            LOCATION
          </h2>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Venue Info */}
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#b8860b' }}>
                Вила Юстина
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: '#5a5a5a' }}>
                ВИ ВИЛА ЮСТИНА / VILLA YUSTINA WINERY<br />
                51 Nikola Petkov str, 4228 Устина
              </p>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=ВИ+ВИЛА+ЮСТИНА+VILLA+YUSTINA+WINERY,+51+Nikola+Petkov+str,+4228+Устина&travelmode=driving"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 text-sm font-semibold tracking-widest transition-all hover:opacity-90"
                style={{ backgroundColor: '#8b7355', color: '#fff' }}
              >
                GET DIRECTIONS
              </a>
            </div>

            {/* Google Maps Embed */}
            <div
              className="h-80 md:h-96 overflow-hidden shadow-lg"
              style={{ borderRadius: '20px' }}
            >
              <iframe

                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2963.151718917966!2d24.51640967646545!3d42.039926855266124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14acbf7c3302a73f%3A0xbb07c5814f1358b1!2z0JLQmCDQktCY0JvQkCDQrtCh0KLQmNCd0JAgLyBWSUxMQSBZVVNUSU5BIFdJTkVSWQ!5e0!3m2!1sbg!2sbg!4v1769028286546!5m2!1sbg!2sbg"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Wedding Venue Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Wedding Schedule Section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#e8e0d4' }}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{ color: '#8b4513', fontFamily: 'Georgia, serif' }}
              >
                WEDDING
              </h2>
              <h2
                className="text-4xl md:text-5xl font-bold mb-8"
                style={{ color: '#8b4513', fontFamily: 'Georgia, serif' }}
              >
                SCHEDULE
              </h2>
              {/* Schedule Image Placeholder */}
              <div
                className="h-64 rounded-sm"
                style={{
                  backgroundColor: '#c9a87c',
                  backgroundImage: 'linear-gradient(135deg, #d4b896 0%, #a08060 100%)',
                }}
              />
            </div>
            <div className="space-y-8">
              {/* Schedule Items */}
              <div className="border-l-2 pl-6" style={{ borderColor: '#b8860b' }}>
                <p className="text-xs mb-1" style={{ color: '#8b7355' }}>6:00 PM, July 14</p>
                <p className="text-xs mb-2" style={{ color: '#8b7355' }}>Viewpoint Garden, Hotel Restaurant</p>
                <h3 className="text-lg font-bold mb-1" style={{ color: '#b8860b' }}>REHEARSAL DINNER</h3>
                <p className="text-sm" style={{ color: '#5a5a5a' }}>Get-together with family and friends before the big day</p>
              </div>

              <div className="border-l-2 pl-6" style={{ borderColor: '#b8860b' }}>
                <p className="text-xs mb-1" style={{ color: '#8b7355' }}>4:00 PM, July 15</p>
                <p className="text-xs mb-2" style={{ color: '#8b7355' }}>Viewpoint Garden, Hotel Events Area</p>
                <h3 className="text-lg font-bold mb-1" style={{ color: '#b8860b' }}>WEDDING CEREMONY</h3>
                <p className="text-sm" style={{ color: '#5a5a5a' }}>Riley and Lin get married in a formal ceremony</p>
              </div>

              <div className="border-l-2 pl-6" style={{ borderColor: '#b8860b' }}>
                <p className="text-xs mb-1" style={{ color: '#8b7355' }}>5:00 PM, July 15</p>
                <p className="text-xs mb-2" style={{ color: '#8b7355' }}>Viewpoint Garden, Hotel Events Area</p>
                <h3 className="text-lg font-bold mb-1" style={{ color: '#b8860b' }}>COCKTAIL HOUR</h3>
                <p className="text-sm" style={{ color: '#5a5a5a' }}>Drinks and hors d&apos;oeuvres before the reception</p>
              </div>

              <div className="border-l-2 pl-6" style={{ borderColor: '#b8860b' }}>
                <p className="text-xs mb-1" style={{ color: '#8b7355' }}>6:00 PM, July 15</p>
                <p className="text-xs mb-2" style={{ color: '#8b7355' }}>Viewpoint Garden, Hotel Events Area</p>
                <h3 className="text-lg font-bold mb-1" style={{ color: '#b8860b' }}>WEDDING RECEPTION</h3>
                <p className="text-sm" style={{ color: '#5a5a5a' }}>Dinner and a program then dancing afterwards</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#e8e0d4' }}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-12"
                style={{ color: '#8b4513', fontFamily: 'Georgia, serif' }}
              >
                FREQUENTLY ASKED QUESTIONS
              </h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#b8860b' }}>HOW DO I RSVP?</h3>
                  <p className="text-sm" style={{ color: '#5a5a5a' }}>
                    Please RSVP by April 1st. See the contact page below for contact details to RSVP.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#b8860b' }}>IS THERE A DRESS CODE FOR THE WEDDING?</h3>
                  <p className="text-sm" style={{ color: '#5a5a5a' }}>
                    Please come in dressy or smart casual garden attire. Think light-colored suits,
                    slacks with button-down shirts, and midi or maxi dresses in light colors or florals.
                    Contact us for any questions!
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: '#b8860b' }}>DO YOU HAVE A WEDDING REGISTRY?</h3>
                  <p className="text-sm" style={{ color: '#5a5a5a' }}>
                    The greatest gift is your presence! But if you&apos;d like to help us start our lives as
                    newlyweds, click the &quot;Registry&quot; button on the homepage above!
                  </p>
                </div>
              </div>
            </div>
            <div
              className="h-80 rounded-sm self-center"
              style={{
                backgroundColor: '#c9a87c',
                backgroundImage: 'linear-gradient(135deg, #d4b896 0%, #a08060 100%)',
              }}
            />
          </div>
        </div>
      </section>

      {/* Footer / Contact Section */}
      <section className="py-20 px-4" style={{ backgroundColor: '#f5efe6' }}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p
                className="text-3xl mb-2"
                style={{ fontFamily: 'cursive', color: '#8b4513' }}
              >
                Please RSVP
              </p>
              <h2
                className="text-4xl md:text-5xl font-bold mb-12"
                style={{ color: '#b22222', fontFamily: 'Georgia, serif' }}
              >
                BY APRIL 1
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-bold mb-1" style={{ color: '#b8860b' }}>PHONE</h3>
                  <p className="text-sm" style={{ color: '#5a5a5a' }}>(123) 456-7890</p>
                </div>

                <div>
                  <h3 className="text-sm font-bold mb-1" style={{ color: '#b8860b' }}>EMAIL</h3>
                  <p className="text-sm" style={{ color: '#5a5a5a' }}>hello@rileyandlin.com</p>
                </div>

                <div>
                  <h3 className="text-sm font-bold mb-1" style={{ color: '#b8860b' }}>SOCIAL</h3>
                  <div className="flex gap-4 mt-2">
                    <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#8b7355', color: '#fff' }}>f</a>
                    <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#8b7355', color: '#fff' }}>●</a>
                    <a href="#" className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#8b7355', color: '#fff' }}>◷</a>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="h-96 rounded-sm"
              style={{
                backgroundColor: '#c9a87c',
                backgroundImage: 'linear-gradient(45deg, #d4b896 0%, #a08060 100%)',
              }}
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default function GuestsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" style={{ backgroundColor: '#f5efe6' }} />}>
      <GuestsPageContent />
    </Suspense>
  )
}
