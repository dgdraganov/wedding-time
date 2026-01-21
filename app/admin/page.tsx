'use client'

import { useEffect, useState } from 'react'
import { Guest } from '@/types/guest'
import { formatFullName, formatDateShort } from '@/lib/utils/format'
import { AddGuestModal } from '@/components/admin/add-guest-modal'
import { UploadPhotoModal } from '@/components/admin/upload-photo-modal'
import { ConfirmDialog } from '@/components/ui/confirm-dialog'
import { Notification } from '@/components/ui/notification'

export default function AdminPage() {
  const [guests, setGuests] = useState<Guest[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showUploadPhotoModal, setShowUploadPhotoModal] = useState(false)
  const [showConfirmDialog, setShowConfirmDialog] = useState(false)
  const [selectedGuest, setSelectedGuest] = useState<Guest | null>(null)
  const [sendingInvitation, setSendingInvitation] = useState(false)
  const [notification, setNotification] = useState<{
    isOpen: boolean
    type: 'success' | 'error' | 'info'
    title: string
    message: string
  }>({
    isOpen: false,
    type: 'info',
    title: '',
    message: '',
  })
  const [stats, setStats] = useState({
    total: 0,
    confirmed: 0,
    declined: 0,
    pending: 0,
    sent: 0,
  })

  const calculateStats = (guestData: Guest[]) => {
    setStats({
      total: guestData.length,
      confirmed: guestData.filter((g) => g.rsvp_status === 'confirmed').length,
      declined: guestData.filter((g) => g.rsvp_status === 'declined').length,
      pending: guestData.filter((g) => g.rsvp_status === 'pending' || !g.rsvp_status).length,
      sent: guestData.filter((g) => g.invitation_sent_at).length,
    })
  }

  useEffect(() => {
    const loadGuests = async () => {
      try {
        const response = await fetch('/api/guests')
        const data = await response.json()

        if (response.ok && data.guests) {
          setGuests(data.guests)
          calculateStats(data.guests)
        }
      } catch (error) {
        console.error('Error loading guests:', error)
      } finally {
        setLoading(false)
      }
    }
    loadGuests()
  }, [])

  const loadGuests = async () => {
    try {
      const response = await fetch('/api/guests')
      const data = await response.json()

      if (response.ok && data.guests) {
        setGuests(data.guests)
        calculateStats(data.guests)
      }
    } catch (error) {
      console.error('Error loading guests:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSendInvitationClick = (guest: Guest) => {
    setSelectedGuest(guest)
    setShowConfirmDialog(true)
  }

  const sendInvitation = async () => {
    if (!selectedGuest) return

    setSendingInvitation(true)

    try {
      const response = await fetch('/api/send-invitation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ guestId: selectedGuest.id }),
      })

      if (response.ok) {
        setNotification({
          isOpen: true,
          type: 'success',
          title: 'Invitation Sent!',
          message: `Wedding invitation successfully sent to ${selectedGuest.email}`,
        })
        setShowConfirmDialog(false)
        loadGuests()
      } else {
        const data = await response.json()
        setNotification({
          isOpen: true,
          type: 'error',
          title: 'Failed to Send',
          message: data.error || 'Something went wrong. Please try again.',
        })
      }
    } catch (error) {
      setNotification({
        isOpen: true,
        type: 'error',
        title: 'Failed to Send',
        message: 'Unable to send invitation. Please check your connection and try again.',
      })
    } finally {
      setSendingInvitation(false)
    }
  }

  const handleAddGuest = () => {
    setShowAddModal(true)
  }

  const handleGuestAdded = () => {
    loadGuests()
  }

  const handleUploadPhoto = () => {
    setShowUploadPhotoModal(true)
  }

  const handlePhotoUploaded = () => {
    setNotification({
      isOpen: true,
      type: 'success',
      title: 'Photos Uploaded!',
      message: 'Your photos have been successfully uploaded to the gallery.',
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <div className="flex gap-3">
              <a
                href="/gallery"
                className="px-4 py-2 text-gray-700 hover:text-gray-900 transition-colors"
              >
                Gallery
              </a>
              <a
                href="/"
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                View Website
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm font-medium text-gray-500">Total Guests</div>
            <div className="mt-2 text-3xl font-bold text-gray-900">{stats.total}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm font-medium text-gray-500">Confirmed</div>
            <div className="mt-2 text-3xl font-bold text-green-600">{stats.confirmed}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm font-medium text-gray-500">Declined</div>
            <div className="mt-2 text-3xl font-bold text-red-600">{stats.declined}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm font-medium text-gray-500">Pending</div>
            <div className="mt-2 text-3xl font-bold text-yellow-600">{stats.pending}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm font-medium text-gray-500">Invited</div>
            <div className="mt-2 text-3xl font-bold text-blue-600">{stats.sent}</div>
          </div>
        </div>

        {/* Actions */}
        <div className="mb-6 flex gap-3">
          <button
            onClick={handleAddGuest}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            + Add Guest
          </button>
          <button
            onClick={handleUploadPhoto}
            className="bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            + Upload Photos
          </button>
        </div>

        {/* Add Guest Modal */}
        <AddGuestModal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          onSuccess={handleGuestAdded}
        />

        {/* Upload Photo Modal */}
        <UploadPhotoModal
          isOpen={showUploadPhotoModal}
          onClose={() => setShowUploadPhotoModal(false)}
          onSuccess={handlePhotoUploaded}
        />

        {/* Confirm Send Invitation Dialog */}
        <ConfirmDialog
          isOpen={showConfirmDialog}
          onClose={() => setShowConfirmDialog(false)}
          onConfirm={sendInvitation}
          title="Send Wedding Invitation"
          message={`Are you sure you want to send a wedding invitation to ${
            selectedGuest ? formatFullName(selectedGuest.first_name, selectedGuest.last_name) : ''
          } (${selectedGuest?.email})?`}
          confirmText="Send Invitation"
          isLoading={sendingInvitation}
        />

        {/* Notification Toast */}
        <Notification
          isOpen={notification.isOpen}
          onClose={() => setNotification({ ...notification, isOpen: false })}
          type={notification.type}
          title={notification.title}
          message={notification.message}
        />

        {/* Guests Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Invitation Sent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {guests.map((guest) => (
                <tr key={guest.id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatFullName(guest.first_name, guest.last_name)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{guest.email}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        guest.rsvp_status === 'confirmed'
                          ? 'bg-green-100 text-green-800'
                          : guest.rsvp_status === 'declined'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {guest.rsvp_status || 'pending'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {guest.invitation_sent_at
                      ? formatDateShort(guest.invitation_sent_at)
                      : 'Not sent'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button
                      onClick={() => handleSendInvitationClick(guest)}
                      className="text-blue-600 hover:text-blue-900 hover:underline mr-4"
                    >
                      Send Invitation
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {guests.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No guests yet. Add your first guest!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
