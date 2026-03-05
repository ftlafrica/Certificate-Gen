import React from 'react'

interface CertificateProps {
  fullName?: string
  track?: string
  programme?: string
  nova?: string
  issueDate?: string
  certificationId?: string
}

export default function ServerCertificate({
  fullName = 'Name Surname',
  track = 'AI for Data Analytics & Business Intelligence',
  programme = 'AI Data Explorer & Insight Analyst',
  nova = 'NOVA 1',
  issueDate = '14 September 2025',
  certificationId = 'AIT-NOVA1-001'
}: CertificateProps) {
  return (
    <div
      style={{
        width: '297mm',
        height: '210mm',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        backgroundImage: 'url(/certificate.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.1), rgba(0,0,0,0.5))'
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '48px',
          color: 'white'
        }}
      >
        <div style={{ height: '160px', display: 'flex', justifyContent: 'flex-start' }}>
          <div style={{ marginLeft: 0 }}>
            <img
              src="/logo.png"
              width={160}
              height={160}
              alt="FTL Africa Logo"
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
            />
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ textAlign: 'center', maxWidth: '768px' }}>
            <div style={{ marginBottom: '16px' }}>
              <h1
                style={{
                  color: 'white',
                  fontSize: '64px',
                  letterSpacing: '0.1em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '12px',
                  fontFamily: 'Orbitron, Helvetica Neue, Arial, sans-serif',
                  fontWeight: 700,
                  margin: 0
                }}
              >
                CERTIFICATE OF COMPLETION
              </h1>
            </div>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: '40px',
              marginBottom: '24px',
              position: 'relative'
            }}>
              <h2
                style={{
                  fontSize: '48px',
                  fontWeight: 'bold',
                  color: '#d1d5db',
                  lineHeight: 1.25,
                  letterSpacing: '0.025em',
                  whiteSpace: 'nowrap',
                  zIndex: 10,
                  fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
                  margin: 0
                }}
              >
                {fullName}
              </h2>
            </div>

            <div style={{ color: '#e5e7eb' }}>
              <p
                style={{
                  fontSize: '18px',
                  color: '#d1d5db',
                  lineHeight: 1.5,
                  fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
                  margin: '0 0 12px 0'
                }}
              >
                For successfully completing the {nova} - AI Vanguard Quest: Ignition Trail in
                <br />
                the track "{track}"
              </p>
              <p
                style={{
                  fontFamily: 'Inter, Helvetica Neue, Arial, sans-serif',
                  fontSize: '22px',
                  fontWeight: 800,
                  color: '#e5e7eb',
                  margin: 0
                }}
              >
                ({programme})
              </p>
            </div>
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          alignmentBaseline: 'baseline',
          width: '100%',
          marginTop: '64px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <img
              src="/signature.png"
              alt="Signature"
              style={{ height: '48px', objectFit: 'contain', marginBottom: '4px' }}
            />
            <div
              style={{
                fontWeight: 800,
                color: 'white',
                fontSize: '16px',
                marginBottom: '8px',
                fontFamily: 'Instrument Sans, Inter, Helvetica Neue, Arial, sans-serif'
              }}
            >
              Solomon Okpako
            </div>
            <p
              style={{
                fontWeight: 'bold',
                color: 'white',
                fontSize: '12px',
                fontFamily: 'Instrument Sans, Inter, Helvetica Neue, Arial, sans-serif',
                margin: 0
              }}
            >
              Founder/Director, FTLAfrica
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: '100px', height: '100px' }}>
              <img src="/badge.png" alt="Badge" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <p style={{ fontWeight: 'bold', color: '#e5e7eb', fontSize: '12px', margin: 0 }}>
              Date of Issue: {issueDate}
            </p>
          </div>

          <div style={{ textAlign: 'center' }}>
            <div
              style={{
                width: '80px',
                height: '80px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid #00d9ff',
                borderRadius: '4px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '4px'
              }}
            >
              <div style={{
                width: '72px',
                height: '72px',
                backgroundColor: 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <div style={{ width: '72px', height: '72px', backgroundColor: 'white' }} />
              </div>
            </div>
            <a
              href={`/certificate/${certificationId}`}
              style={{
                color: 'white',
                fontWeight: 'bold',
                fontSize: '12px',
                marginTop: '8px',
                textDecoration: 'underline',
                cursor: 'pointer',
                display: 'block'
              }}
            >
              Verify Certificate
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}