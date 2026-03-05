import { NextResponse } from 'next/server'
import { findCertificateById } from '@/lib/neon'
export async function GET (
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    if (!id) {
      return NextResponse.json(
        { error: 'Certificate ID is required' },
        { status: 400 }
      )
    }
    const certificate = await findCertificateById(id)
    if (!certificate) {
      return NextResponse.json(
        { error: 'Certificate not found' },
        { status: 404 }
      )
    }
    return NextResponse.json({ certificate })
  } catch (err: any) {
    console.error('Certificate fetch error:', err)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
