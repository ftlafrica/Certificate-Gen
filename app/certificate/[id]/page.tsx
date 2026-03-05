'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import CertificateDisplay from '@/components/certificate-display'
import Link from 'next/link'

interface Certificate {
  id: number
  certification_id: string
  full_name: string
  email: string
  phone: string
  issue_date: string
  track: string
  programme: string
  nova: string
}

export default function CertificatePage() {
  const params = useParams()
  const id = params?.id as string
  const [certificate, setCertificate] = useState<Certificate | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (id) {
      fetchCertificate(id)
    }
  }, [id])

  const fetchCertificate = async (certificationId: string) => {
    try {
      const response = await fetch(`/api/certificate/${certificationId}`)
      const data = await response.json()

      if (response.ok) {
        setCertificate(data.certificate)
      } else {
        setError(data.error || 'Certificate not found')
      }
    } catch (err) {
      setError('Failed to load certificate')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4'></div>
          <p className='text-slate-600'>Loading certificate...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className='min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center'>
        <div className='text-center max-w-md mx-auto px-4'>
          <div className='bg-red-50 border border-red-200 rounded-lg p-6 mb-6'>
            <div className='flex items-center justify-center w-12 h-12 bg-red-100 rounded-full mx-auto mb-4'>
              <svg
                className='w-6 h-6 text-red-600'
                fill='none'
                stroke='currentColor'
                viewBox='0 0 24 24'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z'
                />
              </svg>
            </div>
            <h2 className='text-xl font-semibold text-red-800 mb-2'>
              Certificate Not Found
            </h2>
            <p className='text-red-600 mb-4'>{error}</p>
          </div>
          <Link
            href='/'
            className='inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors'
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
            Back to Home
          </Link>
        </div>
      </div>
    )
  }

  if (!certificate) {
    return null
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-8'>
      <div className='max-w-sm sm:max-w-2xl md:max-w-4xl lg:max-w-6xl xl:max-w-7xl w-full'>
        <div className='text-center mb-6 sm:mb-8'>
          <h1 className='text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-800 mb-2'>
            Certificate of Completion
          </h1>
          <p className='text-sm sm:text-base text-slate-600'>
            Certificate ID: {certificate.certification_id}
          </p>
        </div>

        <div className='bg-white rounded-lg shadow-2xl p-4 sm:p-6 lg:p-8 mb-6 sm:mb-8'>
          <div className='relative w-full aspect-[4/3] sm:aspect-[3/2] lg:aspect-[3/2] overflow-hidden rounded-lg shadow-lg'>
            <img
              src={`/api/generate-certificate-canvas?${new URLSearchParams({
                fullName: certificate.full_name,
                track: certificate.track,
                programme: certificate.programme,
                nova: certificate.nova,
                issueDate: certificate.issue_date,
                certificationId: certificate.certification_id
              }).toString()}`}
              alt={`Certificate for ${certificate.full_name}`}
              className='w-full h-full object-contain bg-gray-100'
              loading='eager'
            />
          </div>
        </div>

        <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-6 sm:mb-8'>
          <button
            onClick={() => {
              const params = new URLSearchParams({
                fullName: certificate.full_name,
                track: certificate.track,
                programme: certificate.programme,
                nova: certificate.nova,
                issueDate: certificate.issue_date,
                certificationId: certificate.certification_id
              })

              const a = document.createElement('a')
              a.href = `/api/generate-certificate-canvas?${params.toString()}`
              a.download = `certificate-${certificate.certification_id}.png`
              document.body.appendChild(a)
              a.click()
              document.body.removeChild(a)
            }}
            className='w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors text-sm sm:text-base'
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
                d='M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
              />
            </svg>
            Download Certificate
          </button>

          <Link
            href='/'
            className='w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium px-6 py-3 rounded-lg transition-colors text-sm sm:text-base'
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
            Back to Home
          </Link>
        </div>

        <div className='text-center text-xs sm:text-sm text-slate-600 px-2 sm:px-0'>
          <p>
            This certificate is valid and can be verified using the QR code on
            the certificate.
          </p>
          <p className='mt-1 break-words'>
            Verification URL:
            <span className='font-mono text-blue-600 block sm:inline sm:ml-1'>
              {typeof window !== 'undefined'
                ? `${window.location.origin}/certificate/${certificate.certification_id}`
                : `/certificate/${certificate.certification_id}`}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}
