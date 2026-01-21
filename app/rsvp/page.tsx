'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { Guest, RSVPFormData } from '@/types/guest'

export default function RSVPPage() {
  const searchParams = useSearchParams()
  const token = searchParams.get('token')

  const [guest, setGuest] = useState<Guest | null>(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const [rsvpStatus, setRsvpStatus] = useState<'confirmed' | 'declined'>('confirmed')
  const [dietaryRestrictions, setDietaryRestrictions] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [additionalGuests, setAdditionalGuests] = useState<Array<{
    first_name: string
    last_name: string
    dietary_restrictions: string
  }>>([])

  useEffect(() => {
    if (!token) {
      setError('No invitation token provided')
      setLoading(false)
      return
    }

    // Verify token and load guest data
    fetch(`/api/guests/verify-token?token=${token}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error)
        } else {
          setGuest(data.guest)
          setPhoneNumber(data.guest.phone_number || '')
          setDietaryRestrictions(data.guest.dietary_restrictions || '')
        }
      })
      .catch(() => {
        setError('Failed to verify invitation')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [token])

  const handleAddGuest = () => {
    setAdditionalGuests([
      ...additionalGuests,
      { first_name: '', last_name: '', dietary_restrictions: '' },
    ])
  }

  const handleRemoveGuest = (index: number) => {
    setAdditionalGuests(additionalGuests.filter((_, i) => i !== index))
  }

  const handleGuestChange = (
    index: number,
    field: 'first_name' | 'last_name' | 'dietary_restrictions',
    value: string
  ) => {
    const updated = [...additionalGuests]
    updated[index][field] = value
    setAdditionalGuests(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)

    const rsvpData: RSVPFormData = {
      rsvp_status: rsvpStatus,
      dietary_restrictions: dietaryRestrictions || undefined,
      phone_number: phoneNumber || undefined,
      additional_guests: additionalGuests.filter(
        (g) => g.first_name && g.last_name
      ),
    }

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token, rsvpData }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to submit RSVP')
      }

      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit RSVP')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your invitation...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Invalid Invitation
          </h1>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    )
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-green-500 text-5xl mb-4">✓</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Thank You!
          </h1>
          <p className="text-gray-600 mb-6">
            {rsvpStatus === 'confirmed'
              ? "We've received your RSVP and can't wait to celebrate with you!"
              : "We've received your RSVP. We'll miss you but understand!"}
          </p>
          <p className="text-sm text-gray-500">
            A confirmation email has been sent to {guest?.email}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-center text-gray-900 mb-2">
            RSVP to Our Wedding
          </h1>
          <p className="text-center text-gray-600 mb-8">
            Hello, {guest?.first_name} {guest?.last_name}!
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Attendance */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Will you be attending?
              </label>
              <div className="space-y-2">
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="rsvp_status"
                    value="confirmed"
                    checked={rsvpStatus === 'confirmed'}
                    onChange={(e) => setRsvpStatus(e.target.value as 'confirmed')}
                    className="h-4 w-4 text-blue-600"
                  />
                  <span className="ml-3 text-gray-900">
                    ✓ Yes, I'll be there!
                  </span>
                </label>
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="rsvp_status"
                    value="declined"
                    checked={rsvpStatus === 'declined'}
                    onChange={(e) => setRsvpStatus(e.target.value as 'declined')}
                    className="h-4 w-4 text-blue-600"
                  />
                  <span className="ml-3 text-gray-900">
                    ✗ Sorry, I can't make it
                  </span>
                </label>
              </div>
            </div>

            {rsvpStatus === 'confirmed' && (
              <>
                {/* Contact Information */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number (optional)
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder:text-gray-400"
                    placeholder="(123) 456-7890"
                  />
                </div>

                {/* Dietary Restrictions */}
                <div>
                  <label htmlFor="dietary" className="block text-sm font-medium text-gray-700 mb-2">
                    Dietary Restrictions (optional)
                  </label>
                  <textarea
                    id="dietary"
                    value={dietaryRestrictions}
                    onChange={(e) => setDietaryRestrictions(e.target.value)}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder:text-gray-400"
                    placeholder="Any food allergies or dietary preferences..."
                  />
                </div>

                {/* Additional Guests */}
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <label className="block text-sm font-medium text-gray-700">
                      Additional Guests
                    </label>
                    <button
                      type="button"
                      onClick={handleAddGuest}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      + Add Guest
                    </button>
                  </div>

                  {additionalGuests.map((guest, index) => (
                    <div key={index} className="mb-4 p-4 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="text-sm font-medium text-gray-700">
                          Guest {index + 1}
                        </h4>
                        <button
                          type="button"
                          onClick={() => handleRemoveGuest(index)}
                          className="text-red-600 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={guest.first_name}
                          onChange={(e) =>
                            handleGuestChange(index, 'first_name', e.target.value)
                          }
                          placeholder="First Name"
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder:text-gray-400"
                        />
                        <input
                          type="text"
                          value={guest.last_name}
                          onChange={(e) =>
                            handleGuestChange(index, 'last_name', e.target.value)
                          }
                          placeholder="Last Name"
                          className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder:text-gray-400"
                        />
                      </div>
                      <input
                        type="text"
                        value={guest.dietary_restrictions}
                        onChange={(e) =>
                          handleGuestChange(index, 'dietary_restrictions', e.target.value)
                        }
                        placeholder="Dietary restrictions (optional)"
                        className="mt-3 w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder:text-gray-400"
                      />
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {submitting ? 'Submitting...' : 'Submit RSVP'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
