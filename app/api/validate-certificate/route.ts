import { NextResponse } from 'next/server'
import { findCertificateByEmailAndPhone } from '@/lib/neon'
export async function POST (request: Request) {
  try {
    const { email, phone } = await request.json()
    if (!email || !phone) {
      return NextResponse.json(
        { error: 'Email and phone are required' },
        { status: 400 }
      )
    }
    const certificate = await findCertificateByEmailAndPhone(email, phone)
    if (!certificate) {
      return NextResponse.json(
        { error: 'No certificate found for this email and phone combination' },
        { status: 404 }
      )
    }
    return NextResponse.json({ certificate })
  } catch (err: any) {
    console.error('Certificate validation error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
