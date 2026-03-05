'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

export default function CertificateTestPage() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [fontsLoaded, setFontsLoaded] = useState(false)
  const [certificateData] = useState({
    fullName: 'John Doe',
    track: 'AI for Data Analytics & Business Intelligence',
    programme: 'AI Data Explorer & Insight Analyst',
    nova: 'NOVA 1',
    issueDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
    certificationId: 'AIT-NOVA1-TEST001'
  })

  useEffect(() => {
    const loadFonts = () => {
      if (!document.querySelector('#orbitron-fonts')) {
        const link = document.createElement('link')
        link.id = 'orbitron-fonts'
        link.rel = 'stylesheet'
        link.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@400..900&family=Libre+Baskerville:wght@400;700&family=Inter:wght@400;500;600;700&display=swap'

        link.onload = () => {
          setFontsLoaded(true)
        }

        document.head.appendChild(link)
      } else {
        setFontsLoaded(true)
      }
    }

    loadFonts()
  }, [])

  const generateCanvasCertificate = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-certificate-canvas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(certificateData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate certificate')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.style.display = 'none'
      a.href = url
      a.download = `certificate-${certificateData.certificationId}-canvas.png`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (error) {
      console.error('Error generating certificate:', error)
      alert('Failed to generate certificate')
    } finally {
      setIsGenerating(false)
    }
  }

  const viewCertificateImage = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/generate-certificate-canvas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(certificateData),
      })

      if (!response.ok) {
        throw new Error('Failed to generate certificate')
      }

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      window.open(url, '_blank')
    } catch (error) {
      console.error('Error generating certificate:', error)
      alert('Failed to generate certificate')
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white shadow-xl rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Server-Side Certificate Generator
          </h1>
          <div className="mb-8 p-6 bg-gray-100 rounded-lg">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Font Preview:</h2>
            <div
              className={`text-center transition-all duration-500 ${fontsLoaded ? 'opacity-100' : 'opacity-50'}`}
              style={{
                fontFamily: "'Orbitron', 'Libre Baskerville', serif",
                fontSize: '48px',
                fontWeight: 'bold',
                color: '#1a2332',
                letterSpacing: '2px',
                textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
              }}
            >
              CERTIFICATE OF COMPLETION
            </div>
            <p className="text-center text-sm text-gray-600 mt-2">
              {fontsLoaded ? '✅ Orbitron font loaded' : '⏳ Loading Orbitron font...'}
            </p>
          </div>

          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Certificate Data:</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Name:</span> {certificateData.fullName}
              </div>
              <div>
                <span className="font-medium">Track:</span> {certificateData.track}
              </div>
              <div>
                <span className="font-medium">Programme:</span> {certificateData.programme}
              </div>
              <div>
                <span className="font-medium">Nova:</span> {certificateData.nova}
              </div>
              <div>
                <span className="font-medium">Issue Date:</span> {certificateData.issueDate}
              </div>
              <div>
                <span className="font-medium">ID:</span> {certificateData.certificationId}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-700">Generate Certificate:</h2>

            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => generateCanvasCertificate()}
                disabled={isGenerating}
                className="bg-purple-600 hover:bg-purple-700"
              >
                {isGenerating ? 'Generating...' : 'Download Canvas PNG'}
              </Button>

              <Button
                onClick={viewCertificateImage}
                disabled={isGenerating}
                variant="outline"
              >
                {isGenerating ? 'Generating...' : 'View in Browser'}
              </Button>
            </div>
          </div>

          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h3 className="font-semibold text-gray-700 mb-2">How it works:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Server-side generation using Canvas API with Orbitron font</li>
              <li>• High-resolution 300 DPI output optimized for print</li>
              <li>• QR code generation for certificate verification</li>
              <li>• Fast generation with local font file caching</li>
              <li>• No client-side dependencies required</li>
            </ul>

            <div className="mt-4 p-3 bg-blue-50 rounded border-l-4 border-blue-400">
              <p className="text-sm text-blue-800">
                <strong>Font Status:</strong> The Canvas API uses the downloaded Orbitron-Bold.ttf file
                for server-side rendering, while this preview uses the Google Fonts CDN for browser display.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}