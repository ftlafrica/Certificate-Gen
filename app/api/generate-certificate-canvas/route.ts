import { NextRequest, NextResponse } from 'next/server'
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas'
import QRCode from 'qrcode'
import { join } from 'path'
import { existsSync } from 'fs'
export const runtime = 'nodejs'
interface CertificateData {
  fullName: string
  track: string
  programme: string
  nova: string
  issueDate: string
  certificationId: string
}
async function registerFonts (): Promise<{
  orbitronLoaded: boolean
  interLoaded: boolean
  exoLoaded: boolean
}> {
  try {
    const fontsDir = join(process.cwd(), 'public', 'fonts')
    const orbitronPath = join(fontsDir, 'Orbitron-Bold.ttf')
    const interPath = join(fontsDir, 'Inter-SemiBold.ttf')
    const exoPath = join(fontsDir, 'Exo2-Bold.ttf')
    let orbitronLoaded = false
    let interLoaded = false
    let exoLoaded = false
    if (existsSync(orbitronPath)) {
      try {
        GlobalFonts.registerFromPath(orbitronPath, 'Orbitron')
        orbitronLoaded = true
        console.log('Orbitron font loaded successfully')
      } catch (error) {
        console.warn('Failed to load Orbitron font:', error)
      }
    } else {
      console.log('Orbitron font not found, using fallback')
    }
    if (existsSync(interPath)) {
      try {
        GlobalFonts.registerFromPath(interPath, 'Inter')
        interLoaded = true
        console.log('Inter font loaded successfully')
      } catch (error) {
        console.warn('Failed to load Inter font:', error)
      }
    } else {
      console.log('Inter font not found, using fallback')
    }
    if (existsSync(exoPath)) {
      try {
        GlobalFonts.registerFromPath(exoPath, 'Exo2')
        exoLoaded = true
        console.log('Exo2 font loaded successfully')
      } catch (error) {
        console.warn('Failed to load Exo2 font:', error)
      }
    } else {
      console.log('Exo2 font not found, using fallback')
    }
    return { orbitronLoaded, interLoaded, exoLoaded }
  } catch (error) {
    console.warn('Font registration failed:', error)
    return { orbitronLoaded: false, interLoaded: false, exoLoaded: false }
  }
}
export async function GET (request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const data: CertificateData = {
      fullName: searchParams.get('fullName') || 'Name Surname',
      track:
        searchParams.get('track') ||
        'AI for Data Analytics & Business Intelligence',
      programme:
        searchParams.get('programme') || 'AI Data Explorer & Insight Analyst',
      nova: searchParams.get('nova') || 'NOVA 1',
      issueDate: searchParams.get('issueDate') || '14 September 2025',
      certificationId: searchParams.get('certificationId') || 'AIT-NOVA1-001'
    }
    return await generateCertificate(data, request)
  } catch (error) {
    console.error('Error in GET /api/generate-certificate-canvas:', error)
    return new NextResponse('Certificate generation temporarily unavailable', {
      status: 503,
      headers: {
        'Content-Type': 'text/plain'
      }
    })
  }
}
export async function POST (request: NextRequest) {
  try {
    const data: CertificateData = await request.json()
    return await generateCertificate(data, request)
  } catch (error) {
    console.error('Error in POST /api/generate-certificate-canvas:', error)
    return NextResponse.json(
      {
        error: 'Failed to generate certificate',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
async function generateCertificate (
  data: CertificateData,
  request: NextRequest
) {
  try {
    if (typeof createCanvas === 'undefined') {
      console.error('Canvas not available in this environment')
      return NextResponse.json(
        { error: 'Certificate generation not available in this environment' },
        { status: 503 }
      )
    }
    const {
      fullName = 'Name Surname',
      track = 'AI for Data Analytics & Business Intelligence',
      programme = 'AI Data Explorer & Insight Analyst',
      nova = 'NOVA 1',
      issueDate = '14 September 2025',
      certificationId = 'AIT-NOVA1-001'
    } = data
    const verificationUrl = `${request.nextUrl.origin}/certificate/${certificationId}`
    const { orbitronLoaded, interLoaded, exoLoaded } = await registerFonts()
    console.log(
      'Fonts loaded - Orbitron:',
      orbitronLoaded,
      'Inter:',
      interLoaded,
      'Exo2:',
      exoLoaded
    )
    const canvas = createCanvas(2133, 1422)
    const ctx = canvas.getContext('2d')
    const backgroundPath = join(process.cwd(), 'public', 'certificate.png')
    const background = await loadImage(backgroundPath)
    ctx.drawImage(background, 0, 0, canvas.width, canvas.height)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.4)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    try {
      const logoPath = join(process.cwd(), 'public', 'logo.png')
      const logo = await loadImage(logoPath)
      const maxWidth = 300
      const maxHeight = 300
      const logoAspectRatio = logo.width / logo.height
      let logoWidth, logoHeight
      if (logoAspectRatio > 1) {
        logoWidth = Math.min(maxWidth, logo.width)
        logoHeight = logoWidth / logoAspectRatio
      } else {
        logoHeight = Math.min(maxHeight, logo.height)
        logoWidth = logoHeight * logoAspectRatio
      }
      const logoX = 100 + (400 - logoWidth) / 2
      const logoY = 50 + (300 - logoHeight) / 2
      ctx.drawImage(logo, logoX, logoY, logoWidth, logoHeight)
    } catch (error) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'
      ctx.fillRect(100, 50, 400, 300)
      ctx.fillStyle = 'white'
      ctx.font = `48px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
      ctx.textAlign = 'center'
      ctx.fillText('LOGO', 300, 220)
    }
    ctx.fillStyle = 'white'
    ctx.font = `bold 64px ${orbitronLoaded ? 'Orbitron' : (interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter'))}`
    ctx.textAlign = 'center'
    ctx.fillText('CERTIFICATE OF COMPLETION', canvas.width / 2, 420)
    try {
      const arrowPath = join(process.cwd(), 'public', 'arrow.png')
      if (existsSync(arrowPath)) {
        const arrow = await loadImage(arrowPath)
        const targetHeight = 48
        const scaleFactor = targetHeight / arrow.height
        const targetWidth = arrow.width * scaleFactor
        const titleMetrics = ctx.measureText('CERTIFICATE OF COMPLETION')
        const titleEndX = canvas.width / 2 + titleMetrics.width / 2
        const arrowGap = 12
        const arrowX = titleEndX + arrowGap
        ctx.font = `bold 64px ${orbitronLoaded ? 'Orbitron' : (interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter'))}`
        const nMetrics = ctx.measureText('N')
        const ascent = nMetrics.actualBoundingBoxAscent ?? 51.2
        const descent = nMetrics.actualBoundingBoxDescent ?? 12.8
        const textHeight = ascent + descent
        const arrowY = 420 - ascent + (textHeight - targetHeight) / 2
        ctx.drawImage(arrow, arrowX, arrowY, targetWidth, targetHeight)
      } else {
        const titleMetrics = ctx.measureText('CERTIFICATE OF COMPLETION')
        const titleEndX = canvas.width / 2 + titleMetrics.width / 2
        const arrowGap = 8
        const arrowX = titleEndX + arrowGap
        const arrowH = 28
        ctx.font = `bold 64px ${orbitronLoaded ? 'Orbitron' : (interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter'))}`
        const nMetrics = ctx.measureText('N')
        const ascent = nMetrics.actualBoundingBoxAscent || 51.2
        const descent = nMetrics.actualBoundingBoxDescent || 12.8
        const textHeight = ascent + descent
        const arrowY = 420 - ascent + (textHeight - arrowH) / 2
        ctx.strokeStyle = '#00d9ff'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(arrowX, arrowY)
        ctx.lineTo(arrowX + 28, arrowY + 10)
        ctx.lineTo(arrowX, arrowY + 20)
        ctx.stroke()
      }
    } catch (error) {
      console.warn('Failed to load arrow image:', error)
      const titleMetrics = ctx.measureText('CERTIFICATE OF COMPLETION')
      const titleEndX = canvas.width / 2 + titleMetrics.width / 2
      const arrowGap = 8
      const arrowX = titleEndX + arrowGap
      const arrowH = 28
      ctx.font = `bold 64px ${orbitronLoaded ? 'Orbitron' : (interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter'))}`
      const nMetrics = ctx.measureText('N')
      const ascent = nMetrics.actualBoundingBoxAscent || 51.2
      const descent = nMetrics.actualBoundingBoxDescent || 12.8
      const textHeight = ascent + descent
      const arrowY = 420 - ascent + (textHeight - arrowH) / 2
      ctx.strokeStyle = '#00d9ff'
      ctx.lineWidth = 3
      ctx.beginPath()
      ctx.moveTo(arrowX, arrowY)
      ctx.lineTo(arrowX + 28, arrowY + 10)
      ctx.lineTo(arrowX, arrowY + 20)
      ctx.stroke()
    }
    ctx.fillStyle = '#d1d5db'
    ctx.font = `600 48px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
    ctx.textAlign = 'center'
    ctx.fillText('Awarded to', canvas.width / 2, 540)
    ctx.fillStyle = '#e5e7eb'
    ctx.font = `128px ${exoLoaded ? 'Exo2' : (interLoaded ? 'Inter' : 'Inter')}`
    ctx.textAlign = 'center'
    ctx.fillText(fullName, canvas.width / 2, 720)
    ctx.strokeStyle = '#e5e7eb'
    ctx.lineWidth = 3
    ctx.beginPath()
    ctx.moveTo(200, 760)
    ctx.lineTo(1900, 760)
    ctx.stroke()
    ctx.fillStyle = '#d1d5db'
    ctx.font = `36px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
    ctx.textAlign = 'center'
    const line1 = `For successfully completing the ${nova} - AI Vanguard Quest: Ignition Trail in`
    const line2 = `the track "${track}"`
    const line3 = `(${programme})`
    ctx.fillText(line1, canvas.width / 2, 850)
    ctx.fillText(line2, canvas.width / 2, 900)
    ctx.fillStyle = '#e5e7eb'
    ctx.font = `50px ${orbitronLoaded ? 'Orbitron' : (interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter'))}`
    ctx.fillText(line3, canvas.width / 2, 970)
    try {
      const signaturePath = join(process.cwd(), 'public', 'signature.png')
      const signature = await loadImage(signaturePath)
      ctx.drawImage(signature, 200, 1150, 300, 120)
    } catch (error) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'
      ctx.fillRect(200, 1150, 300, 120)
      ctx.fillStyle = 'white'
      ctx.font = `24px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
      ctx.textAlign = 'center'
      ctx.fillText('SIGNATURE', 350, 1215)
    }
    ctx.fillStyle = 'white'
    ctx.font = `600 36px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
    ctx.textAlign = 'center'
    ctx.fillText('Solomon Okpako', 350, 1300)
    ctx.font = `28px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
    ctx.fillText('Founder/Director, FTLAfrica', 350, 1335)
    try {
      const badgePath = join(process.cwd(), 'public', 'badge.png')
      const badge = await loadImage(badgePath)
      ctx.drawImage(badge, canvas.width / 2 - 90, 1090, 180, 180)
    } catch (error) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.2)'
      ctx.beginPath()
      ctx.arc(canvas.width / 2, 1180, 90, 0, 2 * Math.PI)
      ctx.fill()
      ctx.fillStyle = 'white'
      ctx.font = `20px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
      ctx.textAlign = 'center'
      ctx.fillText('BADGE', canvas.width / 2, 1187)
    }
    ctx.fillStyle = '#e5e7eb'
    ctx.font = `28px ${orbitronLoaded ? 'Orbitron' : (interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter'))}`
    ctx.textAlign = 'center'
    ctx.fillText(`Date of Issue: ${issueDate}`, canvas.width / 2, 1330)
    try {
      const qrCodeBuffer = await QRCode.toBuffer(verificationUrl, {
        width: 200,
        margin: 1,
        color: {
          dark: '#000000',
          light: '#FFFFFF'
        }
      })
      const qrImage = await loadImage(qrCodeBuffer)
      ctx.fillStyle = 'white'
      ctx.fillRect(1650, 1110, 160, 160)
      ctx.strokeStyle = '#00d9ff'
      ctx.lineWidth = 4
      ctx.strokeRect(1650, 1110, 160, 160)
      ctx.drawImage(qrImage, 1665, 1125, 130, 130)
    } catch (error) {
      ctx.fillStyle = 'white'
      ctx.fillRect(1650, 1110, 160, 160)
      ctx.strokeStyle = '#00d9ff'
      ctx.lineWidth = 4
      ctx.strokeRect(1650, 1110, 160, 160)
      ctx.fillStyle = 'black'
      ctx.font = `16px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
      ctx.textAlign = 'center'
      ctx.fillText('QR CODE', 1730, 1200)
    }
    ctx.fillStyle = 'white'
    ctx.font = `600 32px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
    ctx.textAlign = 'center'
    ctx.fillText('Scan to verify', 1730, 1310)
    ctx.font = `24px ${interLoaded ? 'Inter' : (exoLoaded ? 'Exo2' : 'Inter')}`
    ctx.fillText(verificationUrl, 1730, 1345)
    const buffer = canvas.toBuffer('image/png')
    return new NextResponse(buffer as any, {
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=31536000',
        'Content-Disposition': `inline; filename="certificate-${certificationId}.png"`
      }
    })
  } catch (error) {
    console.error('Error generating certificate:', error)
    return NextResponse.json(
      { error: 'Failed to generate certificate' },
      { status: 500 }
    )
  }
}
