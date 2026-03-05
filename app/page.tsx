'use client'

import ParticleBackground from '@/components/particle-background'
import CertificateForm from '@/components/certificate-form'

export default function Home () {
  return (
    <main className='min-h-screen relative overflow-hidden'>
      <ParticleBackground />

      <div className='relative z-10'>
        <CertificateForm />
      </div>
    </main>
  )
}
