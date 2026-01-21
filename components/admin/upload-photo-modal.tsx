'use client'

import { useState } from 'react'
import { Modal } from '../ui/modal'

interface UploadPhotoModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
}

export function UploadPhotoModal({ isOpen, onClose, onSuccess }: UploadPhotoModalProps) {
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null)
  const [caption, setCaption] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)

  const resetForm = () => {
    setSelectedFiles(null)
    setCaption('')
    setError(null)
    setUploadProgress(0)
  }

  const handleClose = () => {
    if (!loading) {
      resetForm()
      onClose()
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      // Validate file types
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
      const invalidFiles = Array.from(files).filter(
        (file) => !validTypes.includes(file.type)
      )

      if (invalidFiles.length > 0) {
        setError('Only JPG, PNG, and WebP images are allowed')
        setSelectedFiles(null)
        return
      }

      // Validate file sizes (max 10MB each)
      const maxSize = 10 * 1024 * 1024 // 10MB
      const oversizedFiles = Array.from(files).filter((file) => file.size > maxSize)

      if (oversizedFiles.length > 0) {
        setError('Each file must be less than 10MB')
        setSelectedFiles(null)
        return
      }

      setError(null)
      setSelectedFiles(files)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!selectedFiles || selectedFiles.length === 0) {
      setError('Please select at least one photo')
      return
    }

    setLoading(true)
    setUploadProgress(0)

    try {
      // Upload each file
      const uploadPromises = Array.from(selectedFiles).map(async (file) => {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('caption', caption)

        const response = await fetch('/api/photos', {
          method: 'POST',
          body: formData,
        })

        if (!response.ok) {
          const data = await response.json()
          throw new Error(data.error || 'Failed to upload photo')
        }

        return response.json()
      })

      await Promise.all(uploadPromises)
      setUploadProgress(100)

      // Success
      resetForm()
      onSuccess()
      onClose()
    } catch (err: any) {
      setError(err.message || 'Failed to upload photos. Please try again.')
      setLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Upload Photos">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="photos" className="block text-sm font-medium text-gray-700 mb-1">
            Select Photos <span className="text-red-500">*</span>
          </label>
          <input
            type="file"
            id="photos"
            accept="image/jpeg,image/jpg,image/png,image/webp"
            multiple
            onChange={handleFileChange}
            disabled={loading}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
          />
          <p className="mt-1 text-xs text-gray-500">
            JPG, PNG, or WebP. Max 10MB per file. You can select multiple files.
          </p>
          {selectedFiles && selectedFiles.length > 0 && (
            <p className="mt-2 text-sm text-gray-700">
              {selectedFiles.length} file{selectedFiles.length > 1 ? 's' : ''} selected
            </p>
          )}
        </div>

        <div>
          <label htmlFor="caption" className="block text-sm font-medium text-gray-700 mb-1">
            Caption (Optional)
          </label>
          <textarea
            id="caption"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 text-gray-900 placeholder:text-gray-400"
            placeholder="Add a caption for these photos..."
            disabled={loading}
          />
        </div>

        {loading && (
          <div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-1 text-center">Uploading photos...</p>
          </div>
        )}

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading || !selectedFiles || selectedFiles.length === 0}
            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Uploading...' : 'Upload Photos'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
