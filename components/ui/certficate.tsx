'use client'

import { QRCodeSVG } from 'qrcode.react'
import { useEffect, useState } from 'react'
import Image from 'next/image'
interface CertificateProps {
  fullName?: string
  track?: string
  programme?: string
  nova?: string
  issueDate?: string
  certificationId?: string
}

export default function Certificate({
  fullName = 'Name Surname',
  track = 'AI for Data Analytics & Business Intelligence',
  programme = 'AI Data Explorer & Insight Analyst',
  nova = 'NOVA 1',
  issueDate = '14 September 2025',
  certificationId = 'AIT-NOVA1-001'
}: CertificateProps) {
  const [isMobile, setIsMobile] = useState(false)
  const [fontsLoaded, setFontsLoaded] = useState(false)

  const verificationUrl = `${typeof window !== 'undefined'
      ? window.location.origin
      : 'https://ftlafrica.org'
    }/certificate/${certificationId}`

  useEffect(() => {
    const loadFonts = async () => {
      if (!document.querySelector('#certificate-fonts')) {
        const link = document.createElement('link')
        link.id = 'certificate-fonts'
        link.rel = 'stylesheet'
        link.href =
          'https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Inter:wght@400;500;600;700&family=Island+Moments&family=Instrument+Sans:wght@400;500;600;700&display=swap'
        document.head.appendChild(link)

        link.onload = () => {
          setTimeout(() => {
            setFontsLoaded(true)
          }, 500)
        }
      } else {
        setFontsLoaded(true)
      }
    }

    loadFonts()

    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 640)
    }

    checkScreenSize()
    window.addEventListener('resize', checkScreenSize)

    return () => window.removeEventListener('resize', checkScreenSize)
  }, [])

  return (
    <div className='w-full max-w-6xl aspect-video max-sm:aspect-[4/3] relative overflow-hidden shadow-2xl'>
      <div
        className='absolute inset-0 bg-cover bg-center'
        style={{
          backgroundImage: 'url(/tech-background.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      <div className='absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60' />

      <div className='relative z-10 h-full flex flex-col justify-between px-12 py-8 max-sm:px-4 max-sm:py-3'>
        <div className='h-40 flex justify-start'>
          <div className='ml-0'>
            <Image
              src='/logo.png'
              width={10}
              height={10}
              alt='FTL Africa Logo'
              className='w-full h-full object-contain'
            />
          </div>
        </div>

        <div className='flex-1  flex items-center justify-center'>
          <div className='text-center space-y-2 max-w-3xl max-sm:space-y-0'>
            <div className='space-y-2 mt-2 max-sm:space-y-0 max-sm:mt-0'>
              <h1
                className='text-white text-xl tracking-widest flex items-center justify-center gap-3 max-sm:text-xs max-sm:tracking-wide'
                style={{
                  fontFamily:
                    '"Libre Baskerville", "Times New Roman", Times, serif',
                  fontWeight: 700
                }}
              >
                CERTIFICATE OF COMPLETION
              </h1>
            </div>

            <div className='flex flex-col items-center justify-center mt-5 max-sm:mt-1 relative'>
              <h2
                className='text-3xl font-bold text-gray-300 leading-relaxed tracking-wide whitespace-nowrap max-sm:text-lg max-sm:tracking-normal z-10'
                style={{
                  fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif'
                }}
              >
                {fullName}
              </h2>

              {/* <img
                src='/Wrapper.png'
                alt='Certificate Wrapper'
                className='h-4 w-120 object-contain max-sm:h-1 max-sm:w-40'
              /> */}
            </div>

            <div className='space-y-3 text-gray-100 max-sm:space-y-0'>
              <p
                className='text-base text-gray-300 leading-relaxed max-sm:text-[10px] max-sm:leading-tight'
                style={{
                  fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif'
                }}
              >
                For successfully completing the {nova} - AI Vanguard Quest:
                Ignition Trail in
                <br className='hidden lg:block' />
                <span className='lg:hidden'> </span>
                the track "{track}"
              </p>
              <p
                style={{
                  fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif'
                }}
                className='text-lg font-extrabold text-gray-200 max-sm:text-xs'
              >
                ({programme})
              </p>
            </div>
          </div>
        </div>

        <div className='flex  items-end justify-between align-baseline w-full mt-8 max-sm:mt-1'>
          <div className='text-center'>
            <img
              src='/signature.png'
              alt='Signature'
              className='h-12 object-contain mb-1 max-sm:h-10 max-sm:mb-0'
            />
            <div
              className='font-extrabold text-white text-md mb-2 max-sm:text-[8px] max-sm:mb-0'
              style={{
                fontFamily:
                  '"Instrument Sans", "Inter", "Helvetica Neue", Arial, sans-serif'
              }}
            >
              Solomon Okpako
            </div>
            <p
              className='font-bold text-white text-xs max-sm:text-[7px]'
              style={{
                fontFamily:
                  '"Instrument Sans", "Inter", "Helvetica Neue", Arial, sans-serif'
              }}
            >
              Founder/Director, FTLAfrica
            </p>
          </div>

          <div className='flex flex-col items-center'>
            <div className='relative w-full h-10 sm:h-20 md:h-25'>
              <Image src="/badge.png" fill alt="Badge" className='object-contain' />
            </div>
            <p className='font-bold text-gray-200 text-xs max-sm:text-[8px]'>
              Date of Issue: {issueDate}
            </p>
          </div>

          <div className=''>
            <div className='w-20 h-20 bg-white bg-opacity-10 border border-[#00d9ff] rounded flex items-center justify-center p-1 max-sm:w-8 max-sm:h-8 max-sm:p-0'>
              <QRCodeSVG
                value={verificationUrl}
                size={isMobile ? 28 : 72}
                bgColor='transparent'
                fgColor='#000000'
                level='M'
              />
            </div>
            <a
              target='_blank'
              href={verificationUrl}
              className='text-white font-bold text-xs mt-2 hover:underline cursor-pointer block max-sm:text-[7px] max-sm:mt-0'
            >
              Verify Certificate
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
