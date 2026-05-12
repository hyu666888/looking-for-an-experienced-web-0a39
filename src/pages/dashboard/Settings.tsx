import React, { useEffect, useState, useRef } from 'react'
import { useOutletContext } from 'react-router-dom'
import { Save, QrCode, Download, ExternalLink, Check } from 'lucide-react'
import { QRCodeCanvas } from 'qrcode.react'
import { getRestaurant, saveRestaurant } from '../../lib/db'
import type { Restaurant } from '../../types'

const BASE = '/looking-for-an-experienced-web-0a39'

interface OutletContext {
  restaurant: Restaurant | null
  setRestaurant: (r: Restaurant) => void
}

const Settings: React.FC = () => {
  const { restaurant, setRestaurant } = useOutletContext<OutletContext>()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [slug, setSlug] = useState('')
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const qrRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const r = restaurant ?? getRestaurant()
    if (r) {
      setName(r.name)
      setDescription(r.description ?? '')
      setSlug(r.slug)
    }
  }, [restaurant])

  const publicMenuUrl = restaurant
    ? `${window.location.origin}${BASE}/menu/${restaurant.slug}`
    : ''

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    if (!restaurant) return
    setLoading(true)
    setError(null)

    try {
      const updated = saveRestaurant({
        id: restaurant.id,
        name: name.trim(),
        description: description.trim() || null,
        slug: slug.trim().toLowerCase().replace(/\s+/g, '-'),
      })
      setRestaurant(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error saving settings')
    } finally {
      setLoading(false)
    }
  }

  const downloadQR = () => {
    const canvas = qrRef.current?.querySelector('canvas')
    if (!canvas) return
    const url = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.download = `${restaurant?.slug ?? 'menu'}-qr.png`
    link.href = url
    link.click()
  }

  return (
    <div className="p-6 pb-24 md:pb-6 max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 mt-1">Manage your restaurant profile and QR code</p>
      </div>

      {/* Local demo notice */}
      <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-700">
        This is a local demo — data is stored in this browser only. For a live menu your customers can view, contact us to upgrade.
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Restaurant settings */}
        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Restaurant Profile</h2>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Restaurant name *</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="input-field"
                placeholder="Pizza Palace"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Menu URL slug *
              </label>
              <div className="flex items-center">
                <span className="inline-flex items-center px-3 py-2 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">/menu/</span>
                <input
                  type="text"
                  value={slug}
                  onChange={e => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                  className="input-field rounded-l-none"
                  placeholder="pizza-palace"
                  required
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Only lowercase letters, numbers, and hyphens
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="input-field resize-none"
                rows={3}
                placeholder="Tell customers about your restaurant..."
              />
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : saved ? (
                <>
                  <Check className="w-4 h-4" />
                  Saved!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </button>
          </form>
        </div>

        {/* QR Code */}
        <div className="card">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <QrCode className="w-5 h-5 text-primary-500" />
            Your QR Code
          </h2>

          {restaurant ? (
            <>
              <div className="flex justify-center mb-4">
                <div
                  ref={qrRef}
                  className="p-4 bg-white border-2 border-gray-200 rounded-xl inline-block"
                >
                  <QRCodeCanvas
                    value={publicMenuUrl}
                    size={200}
                    level="M"
                    includeMargin={false}
                    bgColor="#ffffff"
                    fgColor="#000000"
                    imageSettings={{
                      src: '',
                      height: 0,
                      width: 0,
                      excavate: false,
                    }}
                  />
                </div>
              </div>

              <p className="text-xs text-center text-gray-400 mb-4 break-all">
                {publicMenuUrl}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={downloadQR}
                  className="flex-1 btn-primary"
                >
                  <Download className="w-4 h-4" />
                  Download QR
                </button>
                <a
                  href={publicMenuUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open Menu
                </a>
              </div>

              <p className="text-xs text-gray-400 mt-4 text-center">
                Print this QR code and place it on your tables, windows, or receipts. Customers scan it with their phone camera to view your menu instantly.
              </p>
            </>
          ) : (
            <div className="text-center py-8 text-gray-400">Loading...</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Settings
