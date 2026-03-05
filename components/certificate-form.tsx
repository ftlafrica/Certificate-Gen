'use client'

import type React from 'react'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

interface CertificateFormProps {
}

export default function CertificateForm({ }: CertificateFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [bannerError, setBannerError] = useState<string | null>(null)
  const [showBanner, setShowBanner] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [isEntering, setIsEntering] = useState(false)

  useEffect(() => {
    if (showBanner && !isClosing) {
      setIsEntering(true)
      const timer = setTimeout(() => {
        setIsEntering(false)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [showBanner, isClosing])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^[\d\s\-+()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      setIsLoading(true)
      try {
        const response = await fetch('/api/validate-certificate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: formData.email,
            phone: formData.phone
          })
        })

        const data = await response.json()

        if (response.ok) {
          window.location.href = `/certificate/${data.certificate.certification_id}`
        } else {
          const errorMessage =
            data.error ===
              'No certificate found for this email and phone combination'
              ? 'No certificate found for this email and phone combination. Please verify your credentials and try again.'
              : data.error ||
              'An error occurred while validating your information'

          setBannerError(errorMessage)
          setShowBanner(true)
          setIsClosing(false)
          setErrors({})
        }
      } catch (error) {
        setBannerError(
          'An error occurred while validating your information. Please try again.'
        )
        setShowBanner(true)
        setIsClosing(false)
        setErrors({})
      } finally {
        setIsLoading(false)
      }
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
    if (bannerError && showBanner) {
      handleBannerClose()
    }
  }

  const handleBannerClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      setBannerError(null)
      setShowBanner(false)
      setIsClosing(false)
    }, 300)
  }

  const closeBannerError = () => {
    handleBannerClose()
  }

  return (
    <div className='flex items-center justify-center min-h-screen px-4 py-8'>
      <div className='w-full max-w-xl'>
        <div className='backdrop-blur-2xl bg-gradient-to-br from-slate-900/40 via-blue-900/30 to-slate-900/40 border border-blue-500/20 rounded-2xl shadow-2xl p-8 hover:border-blue-500/40 transition-all duration-300'>
          <div className='mb-10 text-center'>
            <div className='mb-6 flex justify-center'>
              <Image
                src='/logo.png'
                alt='FTL Africa Logo'
                width={120}
                height={64}
                className='h-16 w-auto object-contain'
                priority
              />
            </div>

            <h1 className='text-2xl font-bold text-white mb-4 tracking-wide'>
              Generate Your Course Certificate
            </h1>
            <p className='text-blue-200/70 text-sm font-light tracking-wide'>
              Fill in your details to get your personalized completion certificate
            </p>

          </div>

          {bannerError && showBanner && (
            <div
              className={`mb-6 relative ${isClosing
                  ? 'error-banner-exit'
                  : isEntering
                    ? 'opacity-0 -translate-y-4 scale-90'
                    : 'error-banner-enter'
                }`}
            >
              <div
                className={`bg-red-50 border rounded-xl p-4 pr-12 transition-all duration-300 ${isEntering
                    ? 'border-red-200 shadow-sm'
                    : 'border-red-300 shadow-md shadow-red-100/50'
                  }`}
              >
                <div className='flex items-start'>
                  <div className='flex-shrink-0'>
                    <svg
                      className='w-5 h-5 text-red-400 mt-0.5'
                      fill='currentColor'
                      viewBox='0 0 20 20'
                    >
                      <path
                        fillRule='evenodd'
                        d='M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z'
                        clipRule='evenodd'
                      />
                    </svg>
                  </div>
                  <div className='ml-3 flex-1'>
                    <h3 className='text-sm font-semibold text-red-800'>
                      Certificate Not Found
                    </h3>
                    <p className='text-sm text-red-600 mt-1'>{bannerError}</p>
                  </div>
                </div>
                <button
                  type='button'
                  onClick={closeBannerError}
                  className='absolute top-3 right-3 text-red-400 hover:text-red-600 transition-all duration-200 hover:scale-110 active:scale-95'
                  aria-label='Close error message'
                >
                  <svg
                    className='w-5 h-5'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z'
                      clipRule='evenodd'
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className='space-y-6'>
            <div className='group'>
              <label
                htmlFor='name'
                className='block text-sm font-semibold text-blue-100/90 mb-3 group-focus-within:text-blue-300 transition-colors'
              >
                Full Name{' '}
                <span className='text-blue-200/50 font-normal'>(optional)</span>
              </label>
              <div className='relative'>
                <Input
                  id='name'
                  name='name'
                  type='text'
                  placeholder='John Doe'
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full bg-slate-800/40 border ${errors.name
                      ? 'border-red-400/50 focus:border-red-400'
                      : 'border-blue-500/30 focus:border-blue-400'
                    } rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-1 ${errors.name
                      ? 'focus:ring-red-400/30'
                      : 'focus:ring-blue-400/30'
                    } backdrop-blur-sm transition-all duration-200 font-medium`}
                />
              </div>
              {errors.name && (
                <p className='text-red-300 text-xs mt-2 font-medium'>
                  {errors.name}
                </p>
              )}
            </div>

            <div className='group'>
              <label
                htmlFor='email'
                className='block text-sm font-semibold text-blue-100/90 mb-3 group-focus-within:text-blue-300 transition-colors'
              >
                Email Address
              </label>
              <div className='relative'>
                <Input
                  id='email'
                  name='email'
                  type='email'
                  placeholder='john@example.com'
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-slate-800/40 border ${errors.email
                      ? 'border-red-400/50 focus:border-red-400'
                      : 'border-blue-500/30 focus:border-blue-400'
                    } rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-1 ${errors.email
                      ? 'focus:ring-red-400/30'
                      : 'focus:ring-blue-400/30'
                    } backdrop-blur-sm transition-all duration-200 font-medium`}
                />
              </div>
              {errors.email && (
                <p className='text-red-300 text-xs mt-2 font-medium'>
                  {errors.email}
                </p>
              )}
            </div>

            <div className='group'>
              <label
                htmlFor='phone'
                className='block text-sm font-semibold text-blue-100/90 mb-3 group-focus-within:text-blue-300 transition-colors'
              >
                Phone Number
              </label>
              <div className='relative'>
                <Input
                  id='phone'
                  name='phone'
                  type='tel'
                  placeholder='+1 (555) 123-4567'
                  value={formData.phone}
                  onChange={handleChange}
                  className={`w-full bg-slate-800/40 border ${errors.phone
                      ? 'border-red-400/50 focus:border-red-400'
                      : 'border-blue-500/30 focus:border-blue-400'
                    } rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:ring-1 ${errors.phone
                      ? 'focus:ring-red-400/30'
                      : 'focus:ring-blue-400/30'
                    } backdrop-blur-sm transition-all duration-200 font-medium`}
                />
              </div>
              {errors.phone && (
                <p className='text-red-300 text-xs mt-2 font-medium'>
                  {errors.phone}
                </p>
              )}
            </div>

            <Button
              type='submit'
              disabled={isLoading}
              className='w-full mt-8 bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:from-blue-600 hover:via-blue-700 hover:to-blue-800 text-white font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-blue-500/40 disabled:opacity-70 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95'
            >
              {isLoading ? (
                <span className='flex items-center justify-center gap-2'>
                  <svg
                    className='w-5 h-5 animate-spin'
                    fill='none'
                    viewBox='0 0 24 24'
                  >
                    <circle
                      className='opacity-25'
                      cx='12'
                      cy='12'
                      r='10'
                      stroke='currentColor'
                      strokeWidth='4'
                    />
                    <path
                      className='opacity-75'
                      fill='currentColor'
                      d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'
                    />
                  </svg>
                  Validating Credentials...
                </span>
              ) : (
                'Access Certificate'
              )}
            </Button>
          </form>

          <div className='mt-10 pt-8 border-t border-blue-500/10'>
            <div className='flex items-center justify-center gap-4 text-xs text-blue-200/60 font-light'>


            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
