'use client'

import Certificate from '@/components/ui/certficate'
import { useRef, useState, useEffect } from 'react'
import jsPDF from 'jspdf'
import domtoimage from 'dom-to-image-more'
import confetti from 'canvas-confetti'

interface CertificateDisplayProps {
  data: {
    name: string
    email: string
    phone: string
    certificationId?: string
    issueDate?: string
    track?: string
    programme?: string
    nova?: string
  }
  onBack: () => void
}

export default function CertificateDisplay({
  data,
  onBack
}: CertificateDisplayProps) {
  const certificateRef = useRef<HTMLDivElement>(null)
  const [isDownloading, setIsDownloading] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      triggerCelebrationConfetti()
    }, 500)

    return () => clearTimeout(timer)
  }, [])

  const triggerCelebrationConfetti = () => {
    const duration = 4000
    const animationEnd = Date.now() + duration
    const defaults = {
      startVelocity: 35,
      spread: 360,
      ticks: 80,
      zIndex: 1000
    }

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min
    }

    const colorPalettes = [
      ['#f87171', '#ef4444', '#b91c1c', '#fca5a5', '#fee2e2'],
      ['#34d399', '#059669', '#10b981', '#6ee7b7', '#a7f3d0'],
      ['#60a5fa', '#3b82f6', '#2563eb', '#1d4ed8', '#93c5fd'],
      ['#facc15', '#eab308', '#fcd34d', '#fde68a', '#fef3c7'],
      ['#a855f7', '#9333ea', '#7e22ce', '#c084fc', '#e9d5ff'],
      ['#f472b6', '#ec4899', '#db2777', '#f9a8d4', '#fbcfe8']
    ]

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now()
      if (timeLeft <= 0) {
        clearInterval(interval)
        return
      }

      const particleCount = 60 * (timeLeft / duration)
      const palette =
        colorPalettes[Math.floor(Math.random() * colorPalettes.length)]

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: palette,
        scalar: randomInRange(0.8, 1.2)
      })

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: palette,
        scalar: randomInRange(0.8, 1.2)
      })
    }, 250)
  }

  const triggerDownloadConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: [
        '#3b82f6',
        '#1d4ed8',
        '#1e40af',
        '#60a5fa',
        '#93c5fd',
        '#fbbf24',
        '#f59e0b'
      ]
    })
  }

  const handleDownloadPDF = async () => {
    if (!certificateRef.current) return

    try {
      setIsDownloading(true)

      triggerDownloadConfetti()

      await new Promise(resolve => setTimeout(resolve, 3000))

      if (typeof document !== 'undefined') {
        await document.fonts.ready
      }

      await new Promise(resolve => setTimeout(resolve, 1000))

      const originalStyle = certificateRef.current.style.cssText
      certificateRef.current.style.border = 'none'
      certificateRef.current.style.outline = 'none'
      certificateRef.current.style.boxShadow = 'none'

      const certDiv = certificateRef.current.querySelector('div')
      const originalCertStyle = certDiv?.style.cssText || ''
      if (certDiv) {
        certDiv.style.boxShadow = 'none'
        certDiv.style.border = 'none'
        certDiv.style.outline = 'none'
      }

      const dataUrl = await domtoimage.toPng(certificateRef.current, {
        quality: 1,
        scale: 4,
        style: {
          transform: 'scale(1)',
          transformOrigin: 'top left',
          border: 'none',
          outline: 'none',
          boxShadow: 'none'
        },
        filter: (element: any) => {
          if (element.style) {
            element.style.border = 'none'
            element.style.outline = 'none'
          }
          return true
        },
        bgcolor: 'white',
        imagePlaceholder: undefined,
        cacheBust: true
      })

      certificateRef.current.style.cssText = originalStyle
      if (certDiv) {
        certDiv.style.cssText = originalCertStyle
      }

      const img = new Image()
      img.onload = () => {
        const imgWidth = img.width
        const imgHeight = img.height

        const aspectRatio = imgWidth / imgHeight
        let pdfWidth, pdfHeight

        if (aspectRatio > 1) {
          pdfWidth = 297
          pdfHeight = pdfWidth / aspectRatio
        } else {
          pdfHeight = 210
          pdfWidth = pdfHeight * aspectRatio
        }

        const pdf = new jsPDF({
          orientation: aspectRatio > 1 ? 'landscape' : 'portrait',
          unit: 'mm',
          format: [pdfWidth, pdfHeight]
        })

        pdf.addImage(dataUrl, 'PNG', 0, 0, pdfWidth, pdfHeight, '', 'FAST')
        pdf.save(
          `certificate-${data.name.replace(/\s+/g, '-').toLowerCase()}.pdf`
        )
        setIsDownloading(false)
      }

      img.onerror = () => {
        certificateRef.current!.style.cssText = originalStyle
        if (certDiv) {
          certDiv.style.cssText = originalCertStyle
        }
        console.error('Error loading image for PDF')
        alert('Failed to generate PDF. Please try again.')
        setIsDownloading(false)
      }

      img.src = dataUrl
    } catch (error) {
      console.error('Error generating PDF:', error)
      alert('Failed to generate PDF. Please try again.')
      setIsDownloading(false)
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 py-8 px-4'>
      <div className='max-w-5xl mx-auto'>
        <div className='mb-8'>
          <button
            onClick={onBack}
            className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium transition-colors mb-6'
          >
            <svg
              className='w-5 h-5'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M15 19l-7-7 7-7'
              />
            </svg>
            Back to Form
          </button>
          <h1 className='text-3xl font-bold text-slate-900'>
            Your Certificate is Ready
          </h1>
          <p className='text-slate-600 mt-2'>
            Download or share your professional certificate
          </p>
        </div>

        <div className='mb-8 flex justify-center'>
          <div className='w-full max-w-4xl'>
            <div ref={certificateRef}>
              <Certificate
                fullName={data.name}
                track={data.track}
                programme={data.programme}
                nova={data.nova}
                issueDate={data.issueDate}
                certificationId={data.certificationId}
              />
            </div>
          </div>
        </div>

        <div className='flex flex-col sm:flex-row gap-4 justify-center mb-8'>
          <button
            onClick={handleDownloadPDF}
            disabled={isDownloading}
            className='relative group bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-2xl hover:shadow-blue-500/40 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-3 overflow-hidden'
          >
            <div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out'></div>\n\n            <div className='relative z-10 flex items-center gap-3'>
              {isDownloading ? (
                <>
                  <div className='animate-spin rounded-full h-5 w-5 border-b-2 border-white'></div>
                  <span className='text-lg'>Downloading...</span>
                </>
              ) : (
                <>
                  <svg
                    className='w-5 h-5 group-hover:animate-bounce'
                    fill='none'
                    stroke='currentColor'
                    viewBox='0 0 24 24'
                  >
                    <path
                      strokeLinecap='round'
                      strokeLinejoin='round'
                      strokeWidth={2}
                      d='M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
                    />
                  </svg>
                  <span className='text-lg'>Download as PDF</span>
                </>
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
